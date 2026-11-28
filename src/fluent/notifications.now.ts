import '@servicenow/sdk/global'
import { EmailNotification } from '@servicenow/sdk/core'

EmailNotification({
    $id: Now.ID['claim_submission_email'],
    name: 'AeroFind claim submitted',
    table: 'x_2317378_aerofind_lost_claim',
    triggerConditions: { onRecordInsert: true },
    recipientDetails: { recipientFields: ['passenger'] },
    emailContent: {
        subject: `AeroFind claim \${number} received`,
        contentType: 'text/plain',
        messageText: 'We received your lost-property claim. Sign in to AeroFind to check its status.',
    },
})

EmailNotification({
    $id: Now.ID['claim_status_email'],
    name: 'AeroFind passenger claim update',
    table: 'x_2317378_aerofind_lost_claim',
    triggerConditions: {
        onRecordUpdate: true,
        advancedCondition: `answer = current.getElement('claim_status').changes() &&
            ['match_found', 'approved', 'rejected', 'completed'].indexOf(current.getValue('claim_status')) !== -1;`,
    },
    recipientDetails: { recipientFields: ['passenger'] },
    emailContent: {
        subject: `AeroFind claim \${number} updated`,
        contentType: 'text/plain',
        messageText: `The status of your lost-property claim has changed to \${claim_status}. Sign in to AeroFind for the next steps.`,
    },
})

EmailNotification({
    $id: Now.ID['release_supervisor_email'],
    name: 'AeroFind release awaiting approval',
    table: 'x_2317378_aerofind_release_request',
    triggerConditions: {
        onRecordUpdate: true,
        advancedCondition: "answer = current.getElement('release_status').changesTo('awaiting_approval');",
    },
    recipientDetails: { recipientFields: ['supervisor'], sendToCreator: false },
    emailContent: {
        subject: `AeroFind release \${number} needs your decision`,
        contentType: 'text/plain',
        messageText: 'A release request has been assigned to you. Sign in to AeroFind to review the verification evidence.',
    },
})

EmailNotification({
    $id: Now.ID['handover_incoming_email'],
    name: 'AeroFind shift handover assigned',
    table: 'x_2317378_aerofind_shift_handover',
    triggerConditions: {
        onRecordInsert: true,
        onRecordUpdate: true,
        advancedCondition: "answer = current.operation() === 'insert' || current.getElement('incoming_staff').changes();",
    },
    recipientDetails: { recipientFields: ['incoming_staff'] },
    emailContent: {
        subject: `AeroFind shift handover \${number} assigned`,
        contentType: 'text/plain',
        messageText: 'Sign in to AeroFind to review and acknowledge your new shift handover.',
    },
})

EmailNotification({
    $id: Now.ID['match_information_request_email'],
    name: 'AeroFind match information requested',
    table: 'x_2317378_aerofind_match_record',
    triggerConditions: {
        onRecordUpdate: true,
        advancedCondition: "answer = current.getElement('review_status').changesTo('info_requested');",
    },
    recipientDetails: { recipientFields: ['lost_claim.passenger'], sendToCreator: true },
    emailContent: {
        subject: `AeroFind needs more information for claim \${lost_claim.number}`,
        contentType: 'text/plain',
        messageText: `AeroFind staff requested the information below. Sign in and use Additional Information on your lost-item claim to respond.

\${information_request}`,
    },
})
