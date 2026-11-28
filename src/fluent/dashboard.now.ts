import '@servicenow/sdk/global'
import { Acl, RestApi, ScriptInclude, UiPage } from '@servicenow/sdk/core'
import { aerofind_staff } from './roles.now'

Acl({
    $id: Now.ID['dashboard_access'],
    type: 'ui_page', name: 'x_2317378_aerofind_dashboard',
    operation: 'execute',
    roles: [aerofind_staff],
})

const operationsAccess = Acl({
    $id: Now.ID['operations_api_access'],
    type: 'rest_endpoint', name: 'AeroFind Operations',
    operation: 'execute',
    roles: [aerofind_staff],
})

UiPage({
    $id: Now.ID['dashboard_page'],
    endpoint: 'x_2317378_aerofind_dashboard.do',
    direct: false,
    description: 'AeroFind lost property staff workspace',
    html: Now.include('../ui/operations.html'),
    clientScript: Now.include('../ui/operations.client.js'),
})

ScriptInclude({
    $id: Now.ID['operations_read_service'],
    name: 'AeroFindOperations',
    description: 'Read models for the AeroFind staff workspace.',
    script: Now.include('../server/AeroFindOperations.js'),
    accessibleFrom: 'package_private',
    clientCallable: false,
})

ScriptInclude({
    $id: Now.ID['operations_review_service'],
    name: 'AeroFindMatchReview',
    description: 'Persist staff review decisions from the workspace and native match forms.',
    script: Now.include('../server/AeroFindMatchReview.js'),
    accessibleFrom: 'package_private',
    clientCallable: false,
})

RestApi({
    $id: Now.ID['operations_api'],
    name: 'AeroFind Operations',
    serviceId: 'operations',
    active: true,
    enforceAcl: [operationsAccess],
    consumes: 'application/json',
    produces: 'application/json',
    routes: [
        {
            $id: Now.ID['operations_data_route'],
            name: 'Read workspace data',
            method: 'GET',
            path: '/workspace',
            active: true,
            authentication: true,
            authorization: true,
            enforceAcl: [operationsAccess],
            script: `(function (request, response) {
                response.setHeader('Cache-Control', 'no-store');
                if (!gs.hasRole('x_2317378_aerofind.staff')) {
                    response.setStatus(403);
                    return;
                }
                var result = new x_2317378_aerofind.AeroFindOperations().read(request.queryParams);
                response.setStatus(result.status);
                response.setBody(result.body);
            })(request, response);`,
        },
        {
            $id: Now.ID['operations_review_route'],
            name: 'Review a match',
            method: 'POST',
            path: '/review/{id}',
            active: true,
            authentication: true,
            authorization: true,
            enforceAcl: [operationsAccess],
            script: `(function (request, response) {
                var body = request.body.data || {};
                var result = new x_2317378_aerofind.AeroFindMatchReview().decide(
                    request.pathParams.id, body.decision, body.message
                );
                response.setHeader('Cache-Control', 'no-store');
                response.setStatus(result.status);
                response.setBody({ message: result.message });
            })(request, response);`,
        },
    ],
})
