import '@servicenow/sdk/global'
import { ScriptInclude } from '@servicenow/sdk/core'

ScriptInclude({
    $id: Now.ID['aerofind_matcher'],
    name: 'AeroFindMatcher',
    description: 'Calculate and persist matching suggestions for staff review.',
    script: Now.include('../server/AeroFindMatcher.js'),
    accessibleFrom: 'package_private',
    clientCallable: false,
})

ScriptInclude({
    $id: Now.ID['aerofind_ai'],
    name: 'AeroFindAI',
    description: 'Optional server-side description comparison.',
    script: Now.include('../server/AeroFindAI.js'),
    accessibleFrom: 'package_private',
    clientCallable: false,
})
