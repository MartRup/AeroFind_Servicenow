/**
 * AeroFind – Phase 5: Intelligent Matching Engine
 * Script Include: AeroFindMatcher
 * Scope: x_2317378_aerofind  |  Access: Caller Restrictions
 *
 * Register this file as a Script Include in ServiceNow:
 *   Name:            AeroFindMatcher
 *   API Name:        x_2317378_aerofind.AeroFindMatcher
 *   Client callable: false
 */
var AeroFindMatcher = Class.create();

AeroFindMatcher.prototype = {

    // ── Public entry points ────────────────────────────────────────────────

    /**
     * Called when a new Lost Claim is submitted.
     * Compares the claim against all available/under-review Found Items.
     * @param {string} claimSysId
     */
    matchClaimAgainstFoundItems: function(claimSysId) {
        var claim = new GlideRecord('x_2317378_aerofind_lost_claim');
        if (!claim.get(claimSysId)) {
            gs.warn('AeroFindMatcher: claim not found ' + claimSysId);
            return;
        }
        // Only match open claims
        var status = claim.getValue('claim_status');
        if (['completed', 'cancelled'].indexOf(status) !== -1) {
            this._invalidate('lost_claim', claimSysId);
            return;
        }

        var fi = new GlideRecord('x_2317378_aerofind_found_item');
        fi.addQuery('item_status', 'IN', 'available,under_review');
        fi.query();
        while (fi.next()) {
            this._evaluateAndSave(claim, fi);
        }
    },

    /**
     * Called when a new Found Item is registered.
     * Compares the item against all open Lost Claims.
     * @param {string} foundItemSysId
     */
    matchFoundItemAgainstClaims: function(foundItemSysId) {
        var fi = new GlideRecord('x_2317378_aerofind_found_item');
        if (!fi.get(foundItemSysId)) {
            gs.warn('AeroFindMatcher: found item not found ' + foundItemSysId);
            return;
        }
        if (['available', 'under_review'].indexOf(fi.getValue('item_status')) === -1) {
            this._invalidate('found_item', foundItemSysId);
            return;
        }

        var claim = new GlideRecord('x_2317378_aerofind_lost_claim');
        claim.addQuery('claim_status', 'NOT IN', 'completed,cancelled');
        claim.query();
        while (claim.next()) {
            this._evaluateAndSave(claim, fi);
        }
    },

    // ── Core Scoring ───────────────────────────────────────────────────────

    /**
     * Calculate similarity score and persist the match record.
     */
    _evaluateAndSave: function(claim, fi) {
        // Allow up to 24 hours of reporting uncertainty.
        var lostDate  = claim.getValue('date_time_lost')  ? new GlideDateTime(claim.getValue('date_time_lost'))  : null;
        var foundDate = fi.getValue('date_time_found') ? new GlideDateTime(fi.getValue('date_time_found')) : null;
        if (lostDate && foundDate) {
            var diff = gs.dateDiff(lostDate.getValue(), foundDate.getValue(), true);
            if (Number(diff) < -86400) {
                this._invalidate('lost_claim', claim.getUniqueValue(), fi.getUniqueValue());
                return;
            }
        }

        var result = this._calculateScore(claim, fi);
        if (result.score < this._threshold('possible', 60)) {
            this._invalidate('lost_claim', claim.getUniqueValue(), fi.getUniqueValue());
            return;
        }

        this._saveMatchRecord(claim, fi, result, 'rule_based');
    },

    /**
     * Hybrid scoring algorithm.
     * Maximum: 100 points
     */
    _calculateScore: function(claim, fi) {
        var score = 0;
        var reasons    = [];
        var matching   = [];
        var differences= [];

        // 1. Category similarity – 25 points
        var claimCat = this._normalize(claim.getValue('category'));
        var fiCat    = this._normalize(fi.getValue('category'));
        if (claimCat && fiCat) {
            if (claimCat === fiCat) {
                score += 25;
                matching.push('Category: ' + fi.getDisplayValue('category'));
            } else {
                differences.push('Category: claim=' + claim.getDisplayValue('category') + ', found=' + fi.getDisplayValue('category'));
            }
        }

        // 2. Brand similarity – 20 points
        var claimBrand = this._normalize(claim.getValue('brand'));
        var fiBrand    = this._normalize(fi.getValue('brand'));
        if (claimBrand && fiBrand) {
            var brandScore = this._stringSimilarity(claimBrand, fiBrand);
            var brandPoints = Math.round(brandScore * 20);
            score += brandPoints;
            if (brandPoints >= 15) {
                matching.push('Brand: ' + fi.getDisplayValue('brand'));
            } else if (brandPoints > 0) {
                differences.push('Brand partial: claim=' + claim.getDisplayValue('brand') + ', found=' + fi.getDisplayValue('brand'));
            }
        }

        // 3. Color similarity – 15 points
        var claimColor = this._normalize(claim.getValue('color'));
        var fiColor    = this._normalize(fi.getValue('color'));
        if (claimColor && fiColor) {
            var colorScore = this._stringSimilarity(claimColor, fiColor);
            var colorPoints = Math.round(colorScore * 15);
            score += colorPoints;
            if (colorPoints >= 10) {
                matching.push('Color: ' + fi.getDisplayValue('color'));
            } else if (colorPoints > 0) {
                differences.push('Color partial: claim=' + claim.getDisplayValue('color') + ', found=' + fi.getDisplayValue('color'));
            }
        }

        // 4. Item name + description similarity – 25 points
        var claimDesc = this._normalize((claim.getValue('item_name') || '') + ' ' + (claim.getValue('item_description') || '') + ' ' + (claim.getValue('unique_features') || ''));
        var fiDesc    = this._normalize((fi.getValue('item_name')    || '') + ' ' + (fi.getValue('description')       || '') + ' ' + (fi.getValue('unique_features')    || ''));
        if (claimDesc.trim() && fiDesc.trim()) {
            var descScore  = this._jaccardSimilarity(claimDesc, fiDesc);
            var descPoints = Math.round(descScore * 25);
            score += descPoints;
            if (descPoints >= 15) {
                matching.push('Description similarity: ' + (descScore * 100).toFixed(0) + '%');
            } else if (descPoints > 0) {
                differences.push('Description low overlap: ' + (descScore * 100).toFixed(0) + '%');
            }
        }

        // 5. Location similarity – 15 points
        var claimLoc = this._normalize(claim.getValue('lost_location'));
        var fiLoc    = this._normalize(fi.getValue('found_location'));
        if (claimLoc && fiLoc) {
            if (claimLoc === fiLoc) {
                score += 15;
                matching.push('Location: ' + fi.getDisplayValue('found_location'));
            } else {
                differences.push('Location: claim=' + claim.getDisplayValue('lost_location') + ', found=' + fi.getDisplayValue('found_location'));
            }
        }

        // Build reason summary
        var matchStrength = 'Low Match';
        if (score >= this._threshold('strong', 80)) { matchStrength = 'Strong Potential Match'; }
        else if (score >= this._threshold('possible', 60)) { matchStrength = 'Possible Match'; }

        reasons.push(matchStrength + ' (Score: ' + score + '/100)');

        return {
            score:       score,
            reason:      reasons.join('. '),
            matching:    matching.join('; '),
            differences: differences.join('; '),
        };
    },

    // ── Match Record Persistence ───────────────────────────────────────────

    _saveMatchRecord: function(claim, fi, result, method) {
        var existing = new GlideRecord('x_2317378_aerofind_match_record');
        existing.addQuery('lost_claim', claim.getUniqueValue());
        existing.addQuery('found_item', fi.getUniqueValue());
        existing.setLimit(1);
        existing.query();

        var found = existing.next();
        if (found && ['pending', 'invalidated'].indexOf(existing.getValue('review_status')) === -1) {
            return;
        }
        if (!found) {
            existing.initialize();
            existing.setValue('lost_claim', claim.getUniqueValue());
            existing.setValue('found_item', fi.getUniqueValue());
        }
        existing.setValue('similarity_score', result.score);
        existing.setValue('match_reason', result.reason);
        existing.setValue('matching_characteristics', result.matching);
        existing.setValue('differences', result.differences);
        existing.setValue('match_method', method);
        existing.setValue('review_status', 'pending');

        // The unique pair index is authoritative during concurrent async runs.
        var saved = found ? existing.update() : existing.insert();
        if (!saved) { return; }

        var freshClaim = new GlideRecord('x_2317378_aerofind_lost_claim');
        if (freshClaim.get(claim.getUniqueValue()) &&
            ['submitted', 'searching'].indexOf(freshClaim.getValue('claim_status')) !== -1) {
            freshClaim.setValue('claim_status', 'match_found');
            freshClaim.update();
        }
    },

    _invalidate: function(field, recordId, foundItemId) {
        var match = new GlideRecord('x_2317378_aerofind_match_record');
        match.addQuery(field, recordId);
        if (foundItemId) {
            match.addQuery('found_item', foundItemId);
        }
        match.addQuery('review_status', 'IN', 'pending,info_requested');
        match.setValue('review_status', 'invalidated');
        match.updateMultiple();
    },

    _threshold: function(name, fallback) {
        var value = Number(gs.getProperty('x_2317378_aerofind.match.' + name, String(fallback)));
        return value >= 1 && value <= 100 ? value : fallback;
    },

    // ── Text Utilities ─────────────────────────────────────────────────────

    _normalize: function(str) {
        if (!str) { return ''; }
        return String(str).toLowerCase().replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();
    },

    /**
     * Jaccard similarity: |intersection| / |union| over word sets.
     */
    _jaccardSimilarity: function(a, b) {
        var setA = this._wordSet(a);
        var setB = this._wordSet(b);
        var keysA = Object.keys(setA);
        var keysB = Object.keys(setB);
        if (keysA.length === 0 && keysB.length === 0) { return 0; }
        var intersection = 0;
        for (var i = 0; i < keysA.length; i++) {
            if (setB[keysA[i]]) { intersection++; }
        }
        var union = keysA.length + keysB.length - intersection;
        return union > 0 ? intersection / union : 0;
    },

    _wordSet: function(str) {
        var words = str.split(' ');
        var set = Object.create(null);
        var STOP = { a:1, an:1, the:1, is:1, it:1, in:1, on:1, at:1, to:1, of:1, and:1, or:1, with:1 };
        for (var i = 0; i < words.length; i++) {
            var w = words[i];
            if (w.length > 1 && !STOP[w]) { set[w] = true; }
        }
        return set;
    },

    /**
     * Simple string similarity (longest-common-subsequence ratio).
     */
    _stringSimilarity: function(a, b) {
        if (!a || !b) { return 0; }
        if (a === b)  { return 1; }
        // Check if one contains the other
        if (a.indexOf(b) !== -1 || b.indexOf(a) !== -1) { return 0.85; }
        // Jaccard on character bigrams
        var biA = this._bigrams(a);
        var biB = this._bigrams(b);
        return this._jaccardSimilarity(biA.join(' '), biB.join(' '));
    },

    _bigrams: function(str) {
        var result = [];
        for (var i = 0; i < str.length - 1; i++) {
            result.push(str[i] + str[i + 1]);
        }
        return result;
    },

    type: 'AeroFindMatcher',
};
