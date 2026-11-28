import '@servicenow/sdk/global'

declare global {
    namespace Now {
        namespace Internal {
            interface Keys extends KeysRegistry {
                explicit: {
                    '8fc11a75837013101ef4e160ceaad3bc': {
                        table: 'sys_scope_privilege'
                        id: '8fc11a75837013101ef4e160ceaad3bc'
                    }
                    aerofind_ai: {
                        table: 'sys_script_include'
                        id: 'c72b2c437388442fb176a7442084b3d1'
                    }
                    aerofind_matcher: {
                        table: 'sys_script_include'
                        id: 'ba3ad531784d44a7a86c42dfa63cdca2'
                    }
                    aerofind_passenger_catalog: {
                        table: 'sc_catalog'
                        id: 'c066c14c1db34d58b5a91344aa5425ba'
                    }
                    aerofind_passenger_category: {
                        table: 'sc_category'
                        id: '684a062c850248a6899077ea9b75e6d6'
                    }
                    aerofind_passenger_report: {
                        table: 'sc_cat_item_producer'
                        id: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                    }
                    ai_log_read: {
                        table: 'sys_security_acl'
                        id: 'd75f82bfffac42189e1a0cb672f6f743'
                    }
                    ai_log_write: {
                        table: 'sys_security_acl'
                        id: 'b9e95eeb273c4c29a3facb998d70c843'
                    }
                    bfd11e3d837013101ef4e160ceaad363: {
                        table: 'sys_scope_privilege'
                        id: 'bfd11e3d837013101ef4e160ceaad363'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '67b189a612984758927ee1a2d613b208'
                    }
                    claim_passenger_update_guard: {
                        table: 'sys_script'
                        id: '09d381a488844283a93dd1b6d6d8af28'
                    }
                    claim_rematch_on_change: {
                        table: 'sys_script'
                        id: '3ba7613b145148a6ba9d05864d6a57f3'
                    }
                    claim_set_passenger: {
                        table: 'sys_script'
                        id: 'f7089429bc094421a370cd2baa3c32e0'
                    }
                    claim_status_email: {
                        table: 'sysevent_email_action'
                        id: 'c8228a46f87d48a181e1b168df534b00'
                    }
                    claim_submission_email: {
                        table: 'sysevent_email_action'
                        id: '0aa120695d4c4ce3bf47d9c8603efe53'
                    }
                    claim_trigger_match: {
                        table: 'sys_script'
                        id: '7ca0f1cee9d3434fb75e3595e8bf821b'
                    }
                    dashboard_access: {
                        table: 'sys_security_acl'
                        id: 'e13157e096a242838428b3a68e6a3a9a'
                    }
                    desk_access: {
                        table: 'sys_security_acl'
                        id: '187be61acb5446c1a09aeb9898d59b58'
                    }
                    found_item_create: {
                        table: 'sys_security_acl'
                        id: '14a25c05595e4cfd8e81bc1f536c4b51'
                    }
                    found_item_delete: {
                        table: 'sys_security_acl'
                        id: 'dcd88852714f4bcebf7347c494c7e1f1'
                    }
                    found_item_invalidate_matches: {
                        table: 'sys_script'
                        id: '38bf1b6a8db6413d855ed56521a64fe9'
                    }
                    found_item_read: {
                        table: 'sys_security_acl'
                        id: '54428231620949c8af6a33165940743b'
                    }
                    found_item_rematch_on_change: {
                        table: 'sys_script'
                        id: 'c62a3939b8d74a0fb3c65e84c8df8f63'
                    }
                    found_item_trigger_match: {
                        table: 'sys_script'
                        id: 'e786a0baf3254e27af7878fc14e3364e'
                    }
                    found_item_unique_features_read: {
                        table: 'sys_security_acl'
                        id: '689670dc9a624c3fa7396b9c3d93bb3f'
                    }
                    found_item_write: {
                        table: 'sys_security_acl'
                        id: 'eb1636e2964b4523aca81f0fae76d610'
                    }
                    found_items_release_guard: {
                        table: 'sys_script'
                        id: '2db3193866984ddebc7b68337d1efc3d'
                    }
                    handover_acknowledge: {
                        table: 'sys_ui_action'
                        id: '9833e92177cc411a8bc476c97b73d18b'
                    }
                    handover_incoming_email: {
                        table: 'sysevent_email_action'
                        id: 'bb3576e45703404994000e89c8736dec'
                    }
                    lost_claim_additional_info_write: {
                        table: 'sys_security_acl'
                        id: 'a197fa55f9c449f98e9ea2dda5a2af4b'
                    }
                    lost_claim_create: {
                        table: 'sys_security_acl'
                        id: '853a1cf07f154497a546b7fcb91b2ba3'
                    }
                    lost_claim_delete: {
                        table: 'sys_security_acl'
                        id: '758ecb42b836408f94d86a09c7b5dba1'
                    }
                    lost_claim_private_notes_read: {
                        table: 'sys_security_acl'
                        id: '13f4c12690a14f68befa3f2a7441f29c'
                    }
                    lost_claim_read: {
                        table: 'sys_security_acl'
                        id: '33e021386bed4a9293ae8f7e8190948c'
                    }
                    lost_claim_staff_fields_write: {
                        table: 'sys_security_acl'
                        id: 'ee5187e534284d1da4b3152ca5b8eece'
                    }
                    lost_claim_write: {
                        table: 'sys_security_acl'
                        id: 'e3bdd9de52a542cab5ac7e250eb2d9c9'
                    }
                    match_accept: {
                        table: 'sys_ui_action'
                        id: '71af66b2ed404efc9d1a90a9172a21b7'
                    }
                    match_create_release_request: {
                        table: 'sys_ui_action'
                        id: '6fe7d70e9cf646558afa496e97d60997'
                    }
                    match_information_request_email: {
                        table: 'sysevent_email_action'
                        id: '9063a0aacf544361a244c18f4f0a9dc7'
                    }
                    match_record_create: {
                        table: 'sys_security_acl'
                        id: '498aa89efaa349cbb8b99dedef4a2671'
                    }
                    match_record_read: {
                        table: 'sys_security_acl'
                        id: 'b1745b1109464b37b4ae71a9939b59fb'
                    }
                    match_record_write: {
                        table: 'sys_security_acl'
                        id: '6c9fca41a6914da9b0fdea20deed0b1e'
                    }
                    match_reject: {
                        table: 'sys_ui_action'
                        id: '4c2c58d11e07443981b79409434c03e8'
                    }
                    operations_api: {
                        table: 'sys_ws_definition'
                        id: '9ff4fd2d3742408f8f4e8cfc9eb0ad95'
                    }
                    operations_api_access: {
                        table: 'sys_security_acl'
                        id: 'ac93564ddfed4de9b12e39dcd6875860'
                    }
                    operations_data_route: {
                        table: 'sys_ws_operation'
                        id: 'a2890d49473a405290889d43e06f820d'
                    }
                    operations_read_service: {
                        table: 'sys_script_include'
                        id: '89ad6111ca2e498c8e18216d8ac09389'
                    }
                    operations_review_route: {
                        table: 'sys_ws_operation'
                        id: '9eea94547cce45a1aafdfe3aa05c76f2'
                    }
                    operations_review_service: {
                        table: 'sys_script_include'
                        id: '0df5da29c595455db8e7acbf10df8346'
                    }
                    package_json: {
                        table: 'sys_module'
                        id: '1dcf8cde51a74f629e7de824f964e917'
                    }
                    property_create: {
                        table: 'sys_security_acl'
                        id: '665c53a78d044faba60b07768d1339d3'
                    }
                    property_delete: {
                        table: 'sys_security_acl'
                        id: '7304385371964415a329c519ff0c718b'
                    }
                    property_read: {
                        table: 'sys_security_acl'
                        id: 'ffa84d0f06f94c408a454d94810edec5'
                    }
                    property_write: {
                        table: 'sys_security_acl'
                        id: '2ba8e1db3a6b484ca1f95accb29a4501'
                    }
                    release_approve: {
                        table: 'sys_ui_action'
                        id: '706111871256419fa3fa9da25b2329c4'
                    }
                    release_confirm_handover: {
                        table: 'sys_ui_action'
                        id: '07ee401b1bac4052b8926a98017fcdb0'
                    }
                    release_reject: {
                        table: 'sys_ui_action'
                        id: 'edae651d040542b793975ae1c4e6d39c'
                    }
                    release_request_approve_field: {
                        table: 'sys_security_acl'
                        id: '69bdaf03937e4b16bc6be863cda4c460'
                    }
                    release_request_complete: {
                        table: 'sys_script'
                        id: 'b22afbc8aade4cdab84497f8460d66e7'
                    }
                    release_request_create: {
                        table: 'sys_security_acl'
                        id: 'beca4ea1266a46e397729c276e325272'
                    }
                    release_request_read: {
                        table: 'sys_security_acl'
                        id: '839a0983e2a24b28849c290e7484d4f6'
                    }
                    release_request_validate: {
                        table: 'sys_script'
                        id: '160bde88139142f1b06d87df71a17c93'
                    }
                    release_request_write: {
                        table: 'sys_security_acl'
                        id: '98a76bac50c8436d8de5c5d4bb4cb7f6'
                    }
                    release_submit_approval: {
                        table: 'sys_ui_action'
                        id: '93f3b11d0ddf4822ad1528367af75892'
                    }
                    release_supervisor_email: {
                        table: 'sysevent_email_action'
                        id: '8424172cd6ff493082f9c28ca015c1fe'
                    }
                    require_handoff: {
                        table: 'sys_script'
                        id: 'e594ee7baa3f4a15addcd62ccb7c9c21'
                    }
                    review_candidates: {
                        table: 'sys_ui_action'
                        id: 'c84bff96ae7e4563839a777294de7ad7'
                    }
                    run_ai_match: {
                        table: 'sys_ui_action'
                        id: 'fcd86e1f77cc41abaf87b39b308efceb'
                    }
                    shift_handover_acknowledge: {
                        table: 'sys_script'
                        id: '3efc1539fe1c40af8d2cf3797c8e7e42'
                    }
                    shift_handover_create: {
                        table: 'sys_security_acl'
                        id: '9d494dc574a04444ac11d54fa571ab7a'
                    }
                    shift_handover_read: {
                        table: 'sys_security_acl'
                        id: '8750d08bb70c4c1d80b21398d10e8b12'
                    }
                    shift_handover_write: {
                        table: 'sys_security_acl'
                        id: '0bf7ef06c710432588c776921c204aef'
                    }
                    src_server_AeroFindAI_js: {
                        table: 'sys_module'
                        id: 'cdea2fd3060c441fbf4e2be0100e2e52'
                    }
                    src_server_AeroFindMatcher_js: {
                        table: 'sys_module'
                        id: '5731369b5d5e41858ce591443d1fdc3d'
                    }
                    src_server_AeroFindMatchReview_js: {
                        table: 'sys_module'
                        id: 'd1b569833bcf46b3bbb4e2ff0d57af05'
                    }
                    src_server_AeroFindOperations_js: {
                        table: 'sys_module'
                        id: '0088581eba174f029d4a683886c08bcb'
                    }
                    'src_server_apply-release-status_js': {
                        table: 'sys_module'
                        id: 'ede62fc48cff4b2fade7a84ea022cd11'
                    }
                    'src_server_demo-data-seeder_js': {
                        table: 'sys_module'
                        id: 'c8977f4c874d4f828b06ff3f1cbd8bf6'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '2ebfabb3a58548c3aa114c6285022bc3'
                    }
                    'src_server_validate-release_js': {
                        table: 'sys_module'
                        id: 'adf3b4a155694328a6e3064d541efa6d'
                    }
                }
                composite: [
                    {
                        table: 'sys_dictionary'
                        id: '007ad53edea14c28b611858152b6b19f'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '00f974a32c2243a3a0762dbe38212795'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            value: 'archived'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0100c2f720ed4057982922ae9878f81d'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'differences'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0188652b123a49af890670547134ee6e'
                        key: {
                            sys_security_acl: '54428231620949c8af6a33165940743b'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0212bcff246a4f0391d4c930969a6fe8'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'matching_characteristics'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '02e8fc66a52748f192fa75050d114726'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'baggage_claim'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0375b97b5c144b5b865329fadfa3910d'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_reason'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '03a8d2ba6e6e48cd9b0cacf8cbd4cd68'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'brand'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '041b08a713f64853aeb5e61371d2a3e2'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'under_verification'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '04ef9fae9bae4e568ba687b8cff61594'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '05d71305c73245c3aa5ed26de3ec2455'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'immigration_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '06d22b1d3da04dd381283e84fe4178ae'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
                            value: 'found'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '06ead61df0284fbbb6ab0469222f3463'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'ai_provider'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '07365ac32d9543519f21173f0545f06f'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'terminal'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0888dc5862ca43b281b33b64e25476c6'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'luggage'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '08af4d6017b04918806189714d25c297'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '093a7ec9bc7944c6b79af8ec2be770e9'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'boarding_gate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '09705212352943a6ad26311f66464da0'
                        key: {
                            name: 'x_2317378_aerofind.admin'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '097640fd0ec44b6fa660eb8202a5dcaf'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'acknowledged_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '099a40735a0e408eaa7a62218273c55e'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '09a53766b96646a49471220a905d24ce'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '09abc410b33943499923c7b456c997c3'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'wallets'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '09e366b6c556416c86e05db92e8c572a'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0aae1fb8f1fd4ce4bb82cecb3f1024e3'
                        key: {
                            sys_security_acl: '853a1cf07f154497a546b7fcb91b2ba3'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0ab10d226cc24a4ca6416afefeb23d8b'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'unique_features'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0b486cc19d1a4fbc9c8f042f404081e2'
                        key: {
                            sys_security_acl: '187be61acb5446c1a09aeb9898d59b58'
                            sys_user_role: {
                                id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                                key: {
                                    name: 'x_2317378_aerofind.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0bfeb314a0a34e6b8289c33825a393d0'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '0dab4e0fbcd34bb983b55a2eec2c8411'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f060b1daabd41df8e9c6a25a3d2d3f4'
                        key: {
                            sys_security_acl: 'b1745b1109464b37b4ae71a9939b59fb'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f445bac36de477fb7ae8b8c49c67b04'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '0f6eae8a36d24a078139c58f08cf1cba'
                        key: {
                            sys_security_acl: '6c9fca41a6914da9b0fdea20deed0b1e'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '0f95f86f6d2e4f94aefd251ef0418144'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'color'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '0f973426b7834c28a15423147aa9277e'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'others'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '0fbd5c5a6bd541b2b9e117d2cfdc6b01'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '10069085f7c048bca47af69d9b095295'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1057be40a22149b6901c2a72498de7fa'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1221d204b0dd47e886e730a79db093a6'
                        key: {
                            list_id: {
                                id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                                key: {
                                    name: 'x_2317378_aerofind_release_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'lost_claim'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '12f0e3a041894c74b985fb6d82af0d6a'
                        key: {
                            sys_security_acl: 'e13157e096a242838428b3a68e6a3a9a'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '135e33e91acf422a8a93f66a01bc6b48'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'review_status'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '13afba68e6ac4e68baa0021fe86f30fb'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'similarity_score'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '159f55d6b3764a6abc56f6aa551e602f'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '15cd78e8052b48e9a4232759e4fa41c4'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'lost_claim'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '161254bbbe224f3ea4775f2c168171a9'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'lost_claim'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '16672ad8a9b54873a289d9b7ae995d53'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'departure_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '16f9c6cce17d44178c33459aceb34719'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '174dcdd704a74706ac25b1bfbbbee1de'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '1817a15720d7467ab38420abd263b0bc'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '18a421cbf7684810a9c8b2cf82248f3a'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'other_location'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '19e0c6487da1441ca47718cfe6b40b20'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'date_time_lost'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1a16b3c4f4db42719135215b3c8ce5e1'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'baggage_claim'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1abca644399048c491617d5daec87377'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            value: 'skipped'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '1b9fe7f15e364586bde043f3cbfe28e9'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'details'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '1c9bd8c808bb4c3682ef6fcccd9e7b7e'
                        key: {
                            category: 'x_2317378_aerofind_found_item'
                            prefix: 'FND'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '1d18d94ecfba4e98adb63e6f8f4c804d'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1de97e2639f245bd815aecfe805670d6'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e7850785d9c4cecaa4e2eeb83484207'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'unique_features'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '1e8111c17c4044628dd880bc59cc3bf3'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1f92da1422c74cd595961b0fa2696db2'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            value: 'invalidated'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '1fd0d158e457463499ef23415dde2296'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'terminal_1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '20865eab7e304620ba087f1822facc33'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '214bbe7a9f00462a9c1ed419fea71483'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'error_message'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '21d058801c194abdba437d10048a3ea6'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'date_time_lost'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '225a3644ced6445288d63434a98985a8'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            value: 'physical_characteristics'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '22811e7d837013101ef4e160ceaad37b'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'status'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '228923559a0e48cb887acd6abad35ad8'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'unique_features'
                            position: '14'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '22cdef7269604812b893b675b8080e7c'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '2383e9bcfe0d4cdf85390e37fae248c0'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'terminal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '23aa426ea43346179018ccabc5a8f0fa'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'email_address'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '243767fbaee0421d88c0f2c9887cd1db'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2462618d083540c5b25ee2f9036753fd'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '2499adb1e42b411cbadbceb508c7fc10'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2609f4c14adf459fa167574bf063cf53'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'electronics'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '270d7207f9cc49dc97675b908b2ff100'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'acknowledged'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '277d8b91bd474f1293217e900fdd7edf'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'handoff_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2804124d310f41db9516616143e748d5'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'food_court'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '286b88c3dd7e4c8584407ab1e01ca2ed'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '28abd9821bdd45a4b64f8c716c7c2fd5'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'matching_result'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '29ce011e3c1241edb7bd9d8f53d1f832'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'lost_claim'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '29f34a73877d4552b65ebf77e73288cb'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '29fbad5535b74cd4a4066f7847a1cd0f'
                        key: {
                            sys_security_acl: 'ac93564ddfed4de9b12e39dcd6875860'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2a6f372dc45e41fa8e22d1344361f3b4'
                        deleted: true
                        key: {
                            sys_security_acl: 'd75f82bfffac42189e1a0cb672f6f743'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '2a7cbaea766e4cf688c35804de4cd600'
                        key: {
                            list_id: {
                                id: '526e936105fe4479b943a6f6dd5cc297'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'item_name'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2a811e7d837013101ef4e160ceaad380'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'report_type'
                            position: '9'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '2c5ecf2a94e44b47bcc29d176607868c'
                        key: {
                            sys_security_acl: '498aa89efaa349cbb8b99dedef4a2671'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '2d102898bcd74e3b83042db8e7ab12f0'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'custody'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '2e811e7d837013101ef4e160ceaad37d'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '2f86d34d968e4107adc15dc667bdaaa3'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'electronics'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '30354e0e941a412a9b649b66668da512'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'ai_provider'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '3074e12867f04ac6b94224fa01c1d690'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'lost_location'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '30cc40d5edfb4d37bb0f5dc4fc109a33'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'claim_status'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3130a53fb1404cdb9fb000dacf0f1362'
                        key: {
                            sys_security_acl: '665c53a78d044faba60b07768d1339d3'
                            sys_user_role: {
                                id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                                key: {
                                    name: 'x_2317378_aerofind.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '314ec8df1a34440590fa29770067fe78'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item_description'
                            position: '13'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '315fce2c0f0f4e86a94b59dea955f7b5'
                        key: {
                            sys_security_acl: 'a197fa55f9c449f98e9ea2dda5a2af4b'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '31fe992c57f642b69a08f571ac5b5be7'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '323a30c78a7947b4a6030cb6f340da37'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'parking_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3379525dfe97421eaef3d9d1e0cc8dae'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            value: 'clothing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '34c3c197b7134b0a93b13ecf4b327aca'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'item_description'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '3547590aa71345419cd62bd79591cb8a'
                        key: {
                            sys_security_acl: '689670dc9a624c3fa7396b9c3d93bb3f'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3580c1416d744e7fb2534b4e2d5c6ab8'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'arrival_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '366626158f3346698cbdafdb569a21b4'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '36b3fa3e336b4a72ac0c1166db33b811'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'item_description'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '37b00b0a2386407eb718923396621755'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '6'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '385985d2524f405f80ee1b5fe6ff5724'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'gate_number'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '39a60832dfea4d7abc2bb5a9d2a4f148'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '39e39ad0570d40ef8549fec6cc87e7f8'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_notes'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3aaf0a4cdedf4ad39031517ccb0d5390'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'match_found'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '3bd3d508b38b4267b6f4a619c41c0d5a'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'gate_number'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3da72c774fa94126990130b9802a1b2d'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_notes'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            caption: 'Staff tracking'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3e71c064c4cc4e529816e7cfcaef8408'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'restroom'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3f03da19e5d7472abb1d9209f0347f0b'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'laptops'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '3fa597501a1641ebb131a6efd0b15836'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'travel_documents'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '3fc30bfa5a2d4e02bf473890b153cb03'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'related_claim'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '3ff15f18c24b471c8546a9ca75598770'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '40533c5439de4467a95481d0bf6c70b4'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            value: 'other_evidence'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '40b8c3b6533440a79e4d141c8a3f779b'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'location_detail'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '40da333e750748c7a1a1980c4180142f'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '413508f60f7d4202b724bca96f9eae06'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'searching'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4164f905771e4b3ca8c529151e7eb477'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'contact_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '428416bcb1004bada4763078dc7dc620'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
                            value: 'lost'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '42841770a32b4bc9986602f73dc39621'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '42bcf3e75cc848b89b21b05e528aadd6'
                        key: {
                            sys_ui_form: {
                                id: '6e81867879624ab6b78d89a0e9798e6f'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '43178965d2b041af851049a30833bc37'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '43aaf825044840f29135dd065aa98fa4'
                        key: {
                            sys_security_acl: 'b1745b1109464b37b4ae71a9939b59fb'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '44a9d979d4af4bf5a557b0cfad45cc2d'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                            value: 'combined_ai'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '452e09c1ce4f4a839cd07aabf9a15ea7'
                        key: {
                            list_id: {
                                id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                                key: {
                                    name: 'x_2317378_aerofind_release_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'release_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4576ef704d304af09b6d6d595545c41f'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '45dd2956c75b4e0c86a5ecb2c87136f6'
                        key: {
                            sys_security_acl: '98a76bac50c8436d8de5c5d4bb4cb7f6'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '45e90de3697a46a4a46d797250e75511'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '45ec69b2247a4b89967133ed9a16632e'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'color'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '46796b5d3a37477b83c38731506e5265'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'storage_location'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '46899f952abe442db58e4863bd91153b'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '47a4dfeceb294d55bbb8c125531d5b0c'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '47efb582382f40d9b64aa95b5d704b64'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'additional_notes'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '4856b1eec29f425b857605d7d3506b7b'
                        key: {
                            name: 'x_2317378_aerofind_property'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '48a7de70280d49afa8d7487b8cf8dbd9'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'ownership_verified'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4a03b3b953fc48af967636ef252079b0'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'incoming_staff'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '4a33dfbdba994df7b5a26978726e7c18'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'item_name'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4b781468adb14a92a898bbdf70b7efc6'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'additional_notes'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4c0cf7d9ab6f416581a23c5900e203a5'
                        key: {
                            sys_security_acl: '98a76bac50c8436d8de5c5d4bb4cb7f6'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4d49ba8aead74f288d422f34e6c6b7b4'
                        key: {
                            sys_security_acl: '69bdaf03937e4b16bc6be863cda4c460'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '4d7a62050c1847ddad89f8f85c2222c7'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '4dce367a84434cf38011cb07f629f3ea'
                        key: {
                            sys_security_acl: '2ba8e1db3a6b484ca1f95accb29a4501'
                            sys_user_role: {
                                id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                                key: {
                                    name: 'x_2317378_aerofind.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4e184c0723a14a53afbe4ab572b467c2'
                        key: {
                            role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                            contains: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4e91965f449547fdb090647162153e99'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'processing_time'
                        }
                    },
                    {
                        table: 'sys_user_role_contains'
                        id: '4eb16d6b453e495b81aaae87df56d181'
                        key: {
                            role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                            contains: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '4ee357fe0f1f4d7892867a34bf57d69c'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '4f5cb381f41049dc8eea1196092c8a01'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '4f74ce00f1334eecb72692fe5de5452e'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'lost_location'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '4fbd2948f83e4e6988282a1bdbd33ee7'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '50627f4f099e4bebba4880fb2862f8d1'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'gate_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '5069f6352ec44d52a033a61e7360df33'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'email_address'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '51c05c84a90a46179dbd0ead5c9b5bd4'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '51d02d1cd01a4a9480731ed919836586'
                        key: {
                            list_id: {
                                id: '526e936105fe4479b943a6f6dd5cc297'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_updated_on'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '524a17966b894c3a9fa6f73114ea299f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'event_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '525c2ce03ac14a878953f434e95919bc'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '526e936105fe4479b943a6f6dd5cc297'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5288cf19474f4d6b94e9fd08f79c9b2a'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '533e716c28d549d5afd202e47f8e5bab'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'recipient_confirmation'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '5356fdcffbd6434ea17b83d8850e8701'
                        key: {
                            sys_security_acl: 'beca4ea1266a46e397729c276e325272'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '54af9b9a7dd143abbbeded77e43a6845'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_name'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '55e26e1d6eee4a6c8be6cda40e627d20'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'bags_backpacks'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '55f7346202a14ee6ae52dd70804262d8'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'acknowledged_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '561a265ed94c40f08c277356909b59f2'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'unique_features'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5621adcbc2494b62a3a18db97b58ab3b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'arrival_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '565363d5c96c42c9b353722955a776fa'
                        deleted: true
                        key: {
                            sys_security_acl: 'd75f82bfffac42189e1a0cb672f6f743'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '56e8facd61e8425596622f477a1df2ef'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'ownership_verified'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5714b05d78fc4a16a15722fde73187f7'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'unique_features'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '571cf6beae134138a9198bc5ad365135'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '57afd992eb0e4c51ac677a3e23146330'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '57b343df201a46e2a7d4e1e16580ee56'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'shift_date'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5848fd6eb78643f6a74510651d71e34b'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '58ca1dcc6e494d5892543f221204b0cc'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'handover_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '58ed526149104673a6e79ff5aa035407'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '58f688c12dd14744bb0b0605a6fe4f12'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'terminal'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: '595f4480b7de457bb145cecafa60664b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            caption: 'Claim details'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '596a3189893447c5876aed9db8763f66'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                            value: 'other'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '59e11b9de57648d397e2cf0822596bc4'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '5a117652c1eb443ca2dea3f84288da03'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5a2df937862b49cc93650fe62cf6883e'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'work_notes'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '5bdf9ccb5b154d85b7b72d2518b0268b'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5c1636106b234f0f8c9b5d6e81cf4276'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'supervisor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5d724cb5c21b426097e70cbfa5ceaf42'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'tablets'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5d98a602bc1c4f39b3a252b821bc7a56'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '5e9d9e719ca0496e8c084cebbff33fe4'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'flight_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '5f43cb4eb4d54af599eaaecef55e793a'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'restroom'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '60aca70dd5c745c6bff55c741041a83a'
                        key: {
                            sys_security_acl: 'd75f82bfffac42189e1a0cb672f6f743'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '612ac58286b84453aad2f9b84897ed88'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            value: 'info_requested'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: '6203cafca3cb4ede82427fb649573b38'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '62233cb228b345cbb827fa2c1ea5a9d1'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6269e70dffcb4e51a385f55a444e0287'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'security_checkpoint'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '62811e7d837013101ef4e160ceaad37d'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'event_date'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '634417bae7e2465abe8ec28cc386c31c'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'additional_information'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '63705e7c46cd4ccead8c97a59f584e20'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'awaiting_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '637857a372324598b3bc3efab62cbaf8'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'brand'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '63944f01564a47dfbf2efc5b26711511'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'assigned_staff'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '63d8b32331a54bf393fc230bfa6eb735'
                        key: {
                            sys_security_acl: 'b1745b1109464b37b4ae71a9939b59fb'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6403524f634a4e1eb3ee26326423778d'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            value: 'failed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '64a1fffbb2574107a7cfd98869f4278f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '65444a114300440a9875cda3fe54c4a7'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'related_claim'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '655dc8c6ff7b4b489ec886bd45567ca4'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'event_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '65b0eba8d37b42e9ae21d1f40763de87'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'contact_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '65e7dc49e12b42b2ba6a8201c55af746'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'draft'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '66308d9fe8594820a78cb303fc7dbdde'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'departure_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '665ee75f43554a3f97eb654f13ed37b4'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: '67dd7640b5a34857a98481b41fc71463'
                        key: {
                            name: 'x_2317378_aerofind.passenger'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6832d9ed86984d3d83e3bca160c2ed88'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68718ff9554e4c9a9881d21f5fb64599'
                        key: {
                            sys_security_acl: '839a0983e2a24b28849c290e7484d4f6'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '689716d0352e4567a118a2adb1346bd3'
                        key: {
                            sys_security_acl: '9d494dc574a04444ac11d54fa571ab7a'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '68ec59240afd4f28bfc7adce53474a03'
                        key: {
                            sys_security_acl: 'a197fa55f9c449f98e9ea2dda5a2af4b'
                            sys_user_role: {
                                id: '67dd7640b5a34857a98481b41fc71463'
                                key: {
                                    name: 'x_2317378_aerofind.passenger'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6a09b1bcb3b9490d80c26d45171b120c'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'related_found_item'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '6a4d07d5dc7f414484b7050246f4da7d'
                        key: {
                            sys_security_acl: '54428231620949c8af6a33165940743b'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sc_cat_item_catalog'
                        id: '6a5b5c7bd4c24bec9f8eb51abf2d3336'
                        key: {
                            sc_cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            sc_catalog: 'c066c14c1db34d58b5a91344aa5425ba'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '6aad84b08c7043f2bd30c92989c0748c'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                            value: 'completed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6c52dbfb828142d081a76b6be158dc19'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6ccbf6be166e435291cb53a26cf4754d'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'related_claim'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6d19e7c63880435d8cbe06767716bf5b'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'brand'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '6db0e3bd4cc64fb6807bb611daf4a989'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6db501db1228455bb74219c1b17367b8'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '6dee99f5272041b8928ddb19e9f01268'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '6e811e7d837013101ef4e160ceaad37f'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'custody'
                            position: '8'
                        }
                    },
                    {
                        table: 'sys_ui_form'
                        id: '6e81867879624ab6b78d89a0e9798e6f'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '6e88d5c0515c451b9522425dc51f3533'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'date_time_lost'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '6ebe8a91ec4241999dd4124713095dcf'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '6f43506746cf45eca41ae095f3b04dc4'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '70219f93424b4c8a836e7715f36f2c44'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'work_notes'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '70715bae82da45f492e23f0ec2bb029d'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '70c3a26f46be4493912818f41bb94c62'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'location_detail'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '716a8692a8434af8bd91f9446a5f4685'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            value: 'bag'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '7339704252ed4878a36e4bbc8d937cc0'
                        key: {
                            sys_security_acl: 'eb1636e2964b4523aca81f0fae76d610'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '73f87fbc847b48d7981d2b6c92744ec7'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '74653107fcf5483abf42acac670ba0fe'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74905e94cbdd459191ac80a0d4f8edc6'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'jewelry'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '74bcca09baae413eaaf52bc0dba8c6fa'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '750c8ad1ec01481c8802fd12d3b684c5'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'active_item_key'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '751e15bfc6264033abf93a89a4b2ecd6'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '754e70083b6641a6953dd80130949451'
                        key: {
                            sys_security_acl: '839a0983e2a24b28849c290e7484d4f6'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '75988e05d40a4baabf2c8fab917ed868'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'storage_location'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '75e0f9921f464924a8ed9ff944c8f8d4'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'terminal_2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '76ba2723bd90499d921c5645c422e809'
                        key: {
                            sys_security_acl: '853a1cf07f154497a546b7fcb91b2ba3'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '77784aa2e6904fc284d74ac61c1f835d'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '77f3712e372040358e9e5bc986973d0b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '77f7ae167a3f4d339e4d1460e659a29e'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'gate_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '77fde15ee60f42108a85125ddfb22b9c'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'laptops'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '78448a16f4ef4e8c8c78d6a302d712f2'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '78fa821663a94cb7980f1772266c56f2'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item_name'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '79290a4fdb214b24978b7b4385b9239d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'food_court'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '79c12d6aee874a589383520d1d0951da'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '79f34810d3b1427084b398e6b900e0eb'
                        key: {
                            sys_security_acl: '853a1cf07f154497a546b7fcb91b2ba3'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7a16cf8d8ce142a18f659372d9b34caf'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7a8b0da7ab194227ac4e9fc51a787761'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'date_time_lost'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7b5bcb9d95674f5589dfbb73db851385'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'airport_lounge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7c7cb563f46e45a99581138c8ee4a17e'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '7c9019749d4e48dda24b86f87ecbdd54'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            value: 'released'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '7cae2acaf4f34cf58987b6465a5f3672'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'custody'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_form_section'
                        id: '7cb98646bd034489bdc556021521f351'
                        key: {
                            sys_ui_form: {
                                id: '6e81867879624ab6b78d89a0e9798e6f'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7cff9752121146dd8ababc02f6764c58'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'error_message'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: '7d1c808249974b868a242084f9b5783c'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'brand'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '7dca99d8a76e4e399ff686fc9650d5de'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'color'
                            position: '5'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '7e6e2f40c33a411c815d00144295367d'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'acknowledged'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: '7fdc1f4e26e643448fd2cfb440467210'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '800686465fb043a8bf9438e2f39e0286'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                            value: 't1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '802729dd52e14421a8183ea048f91544'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '81edf293b338463995aee6d394fc4f2a'
                        key: {
                            category: 'x_2317378_aerofind_lost_claim'
                            prefix: 'CLM'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '81faf2d6c258434cb14099c1e19668d3'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'assigned_staff'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '82160fe239ee4678a7434afa2866de3e'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                            value: 'open'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '82768ba81c1541b9ad01b61681b6afe1'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'incoming_staff'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '82afe7dff20f4ef888037dcc6e72de9d'
                        key: {
                            sys_security_acl: '498aa89efaa349cbb8b99dedef4a2671'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: '82b467e04fc044499512939d89180d48'
                        key: {
                            name: 'x_2317378_aerofind_property'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '835f9d6b68474d34ad3b0ae49f997030'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'similarity_score'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '842c410bccdf48f88f6de98bcc04d3bf'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '84740526fa42419dad1d8ce0df8c3640'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8534c157e3364039ae9e5c2e6c3395b8'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'travel_documents'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8576f2e06b8b45d49e5c3a7bed71ca4e'
                        key: {
                            list_id: {
                                id: '526e936105fe4479b943a6f6dd5cc297'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '857824adea454051aa50b3762e4f4ca0'
                        key: {
                            sys_security_acl: '6c9fca41a6914da9b0fdea20deed0b1e'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '85eb744f81e74ab8beae7c465e7ac089'
                        key: {
                            category: 'x_2317378_aerofind_match_record'
                            prefix: 'MTH'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '88641e39d83a4a148968c35ae5f5d082'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'accessories'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8991fb7548984a85a22a61c0cab173b9'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'item_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '8b6750edb64b49bb9e2388c4415a24a6'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '8cfd7ad577064fa48b8e7816a14837d0'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'additional_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '8d1f4f6d50614683871c404742dc4aca'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8dfa10ac50744da19659b898302ea8d9'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'released_by'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8edae83d898247149fd11f7606f257e9'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'active_item_key'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '8f2aeeac78c343969ba3984866c79418'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9057b759dd994e1997ade0cca49a7476'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'color'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '90a1b3a6b44e414b8c4486b5ea93c4c9'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            value: 'accepted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '90ce11b6b8ec4463aec0d51f645c56bb'
                        key: {
                            sys_security_acl: 'ffa84d0f06f94c408a454d94810edec5'
                            sys_user_role: {
                                id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                                key: {
                                    name: 'x_2317378_aerofind.agent'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '90ef1a721c2a4d018c26d4d7bdb70453'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '91269a86e9334f3e978ae0d2c7a26a74'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'outgoing_staff'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: '9182a1ed60a84635b3d300f378c4796a'
                        key: {
                            category: 'x_2317378_aerofind_ai_log'
                            prefix: 'AIL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '9196b31effbb460ab35f7a82a548da74'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'number'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '91aab04300c94787a9223a4b6427a129'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'accessories'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: '93094dedfb4c4fb9b55543b7c56b83f6'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '93be70c5fd6248f8a0965f1243ba35d7'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '93f881b7133d4561b0371ae60a0b5db9'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'color'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9558480d7b65409b920e63f018540bc1'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '95c5c9f0034f4d1990930060a840f612'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: '95cec4c2f8a647088379101a029ed14e'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '965eb916e0d8424f9f5b42591218fd8d'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'sys_created_on'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9693c912b36d40b88d32401bd5271ccd'
                        key: {
                            list_id: {
                                id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                                key: {
                                    name: 'x_2317378_aerofind_release_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'supervisor'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '96af277e49194a0cb98bf98647b5d200'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'item_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '984f9ed27ef643aab8e28666049d4d9a'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'awaiting_approval'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '986de61bb4e54e9fbc956ab9ad4b9b6a'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'recipient_confirmation'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '99652801b42b4359bac60b9ba8c7a9d4'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9a00fbc27b03440b830c39419b08c7b2'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: '9a8359b4af894b75a3d340ef8819d440'
                        key: {
                            logical_table_name: 'x_2317378_aerofind_release_request'
                            col_name_string: 'active_item_key'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b0c9a62a7b74c9ca0e27a1cf5b2a3e3'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                            value: 'closed'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9b274218d52944b1b525db7e16683631'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'submitted'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9b3990a7d8bb4e2ca36c1594cdfea2fb'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'item'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9b9409b186254a5da67145607fadbf34'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'handoff_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: '9c49f875ce234c9b84b07e2949f774fa'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'outgoing_staff'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: '9ca5b1f9e2294904adcb7f616f173d82'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'details'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: '9cd6d2591c7e4684b4fc0a51dc2ec76d'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                            value: 'rule_based'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: '9df84f8e8f144678948a526c1775e1fc'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: '9f16d6bc24aa4203a4fe27838f085b0b'
                        key: {
                            sys_security_acl: '14a25c05595e4cfd8e81bc1f536c4b51'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a157ed42b84548b289d4d17297bd7428'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1a24ec2d5c1422facb9af4bc8d25e93'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a1c0d0cf031e40f48c747a172e1ea38c'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a21b5e12a44b446580b7a78162df12b3'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'assigned_staff'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a2811e7d837013101ef4e160ceaad37f'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'location_detail'
                            position: '7'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a33b99ae01c7455a8b17e21e8fe0fe67'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'mobile_phones'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'a34ad8893df3455da90912bb691c5949'
                        key: {
                            sys_security_acl: '6c9fca41a6914da9b0fdea20deed0b1e'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a3b5f69cc34a47e5abec72e1b7e4adfe'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'terminal_1'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a3d2075b13944d5bbada34f8132e47ac'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'passenger'
                            position: '1'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a5ae7c489e124be68785f1ea28fd8771'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'related_claim'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a5f7f696a1254295aa9f63609f2f41c3'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'others'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a630cf0fbdc546798f3fb299f86ef39b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'approved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'a6811e7d837013101ef4e160ceaad37c'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a690e50a7c394c3a83d1cca0a64186a9'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verified_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'a6f1b9a2ae7c4ab38b9eba7838e065e0'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'passenger_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a73a49626ebf449a9645bc735a2c29d5'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                            value: 'ai_image'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a83621b59c424979a420113ba047673b'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'passenger'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a9124d6884cc4642bf12ee38fa502a52'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'lost_claim'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'a9a77e27461a4c88b8e181f4cbb8459b'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            value: 'purchase_documentation'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'a9dec4902c2e4802888d9bc61fe06e6b'
                        key: {
                            category: 'x_2317378_aerofind_release_request'
                            prefix: 'REL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'a9e3622364b54146b356ceca9e93407c'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'color'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'aa21225da9034ef0b5af790805b269cf'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'aa5a9ebb95554f61b1e2900b8fc14614'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'pending_tasks'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'ab3a6f34205647cbabdf2913c610db3e'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'ab62161cfafa4a09848d7095c994e454'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ac585b3b21954b90a423cacb133aca9c'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'description'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ad92b51a41c24b91b1f37b1fbc4cbe5b'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            value: 'serial_number'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'adb7b54f394e47c1a7532671c1e65597'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'supervisor'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ae811e7d837013101ef4e160ceaad381'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'terminal'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'aeecb38863854d29a9fb29e604954910'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'af4e1d293ab4480ba207e5be765cb9c8'
                        key: {
                            sys_security_acl: 'beca4ea1266a46e397729c276e325272'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'afdf2473150b4c2bb163a6e3b8ce31ee'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_status'
                            value: 'cancelled'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b0b3248106aa4368b05446108fd2521d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'keys'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b0e6110d7dbe44a0a947ea2ba0626abe'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_method'
                            value: 'concealed_detail'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b1379aba394148abb0b2d0cd1e476a03'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'bags_backpacks'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'b16e0e3caac747f9919984bd7102e48e'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b1d444412c064792ba450db61eeb04e8'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b2147203dc9d4fe4accc6898ed1f0cd6'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'flight_number'
                            position: '11'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b2daffec1caa4012816e316431ed2b74'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_db_object'
                        id: 'b2ecdfd9593c452d8dc4fdd8399cbe44'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3022cb882d24e8080f1ae092a411a56'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'similarity_score'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b3618064589b4fdf91a59f5b3c6b08bb'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'flight_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b3f72f6bc0fb472f998d7831cfb1d430'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'date_time_found'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b4f29a4c92a6476b90a2666c761bd423'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'released_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b50dde1e78aa4d28a5060a093553cb20'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_method'
                            value: 'ai_description'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b5b1a5c232a044b3be438865b5fca6e2'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'storage_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'b6946da0129841e89b991ada55a4b4b6'
                        key: {
                            list_id: {
                                id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                                key: {
                                    name: 'x_2317378_aerofind_release_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b6b9953a4e6c41dfa3a99c2de84e95f8'
                        key: {
                            sys_security_acl: '853a1cf07f154497a546b7fcb91b2ba3'
                            sys_user_role: {
                                id: '67dd7640b5a34857a98481b41fc71463'
                                key: {
                                    name: 'x_2317378_aerofind.passenger'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b6dc0237aee64c76b869f23adf283797'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'matching_result'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'b7ac1fbb7cd4445980c79b7b0f59e87d'
                        key: {
                            sys_security_acl: '98a76bac50c8436d8de5c5d4bb4cb7f6'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b7d330b0e4104832a8843ff90221420c'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'information_request'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'b91525967b034316bd9eac6cc593e8b2'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'b9155ed54f1d47acb655b27c6cf92e61'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'additional_information'
                            position: '15'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'b9ac9304864d4440aca874c7f0ddd012'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'match_reason'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'b9d63d76375740b2aefccf76fb087d0d'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'terminal_2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bad4911255d64a68afab81352b8ec35d'
                        key: {
                            sys_security_acl: '689670dc9a624c3fa7396b9c3d93bb3f'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'bb40c49cafde4017a409a810a188569a'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bb936471e1e84f348f0af275844b9a0d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'other_location'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'bba9fef3fa704a208dad4a4c4008806b'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'pending_tasks'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'bde667c9b89b419ba08ecaf7c400310c'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'wallets'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'bde9fc0490b54bc4ad2c4028cc0f5e11'
                        key: {
                            sys_security_acl: '689670dc9a624c3fa7396b9c3d93bb3f'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'bfcdf3d1ede44048ae6a9f8051f9f4a9'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'report_type'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c098867cc59a43a4aa72f1599ee62f2a'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c2d87d3002794daea12ce52cb7c55a07'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c32306cce3fe4807a42d2afda5260062'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'reviewed_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c3448d4a61ce41c59c1e7e0592ca1215'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'item_description'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c3b3a7fe3cc54e609a8be5c84fc7f363'
                        key: {
                            sys_security_acl: 'eb1636e2964b4523aca81f0fae76d610'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'c3bf87741828422a9c49a21f00d4d619'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c3fdc473d6b1414fb891cf5ed3488b4b'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                            value: 'acknowledged'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c4271d6762e54317b5d771a05efa4c6a'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'additional_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c44f96e1dcb74001b9144ddb98423dae'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'c556b3dd3301492abe63613936743069'
                        key: {
                            endpoint: 'x_2317378_aerofind_dashboard.do'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'c5c4377af5db44a084e098cbac1d2e2d'
                        key: {
                            sys_security_acl: '13f4c12690a14f68befa3f2a7441f29c'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c5ea70bf05f84c1f93bae6437efe200b'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c615b31d0eab4ec68e4a0b23236790ca'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'information_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c666784240fa420d8dae866afd1f5b4c'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'shift_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'c76bc0eb2c324a96bcf7d0c074f9518f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'c7b2634e2e524e0d9051b93a8a2f6a8f'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'passenger_name'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c890c239059748c1ac15658601e0f1a4'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                            value: 'low'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c980626125bc4ddcadfdc63bf3a0932e'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'tablets'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'c988ac5d3d2c43dcb0c1e1139a8b9e52'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            value: 'available'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sc_cat_item_category'
                        id: 'c9932aca2fdc4b678ef0ae679b155b7e'
                        key: {
                            sc_cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            sc_category: '684a062c850248a6899077ea9b75e6d6'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cac8137d826b4e76a8bf42c064484a5e'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'differences'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cc3074c2275e4dc3a30f4ac992f7ed7d'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'mobile_phones'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ccb191b795b34a74bec6c6a9b7148944'
                        key: {
                            sys_security_acl: '14a25c05595e4cfd8e81bc1f536c4b51'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'cd4b3e9c28094a6eb4427f390be4f560'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'related_claim'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ce1a252e16bc43bcb6eee3d3715099e5'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                            value: 'review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ce8132978484440f9015111bb96884d9'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'number'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'cf04b7b2146742b0a9505839f6d97f8f'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'flight_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cf32320563054ef38f90330a33dd1b04'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'luggage'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'cff350820c6440d8a4c43f4f72d621a7'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'security_checkpoint'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd060792d022041468335d63397622282'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'item_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd0673f8034a24a5084c932ef173aa5f9'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
                            value: 't2'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'd0c67b873811446184da1194ba92d6d4'
                        key: {
                            sys_security_acl: 'eb1636e2964b4523aca81f0fae76d610'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd17c0c7ddbbf4af79cdd1f6df58b1b44'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'brand'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd17eee8f340644e09ca02fd7f1f74d6c'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'related_found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd1babe7692c6401d96adba79555622eb'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'item_name'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd28ff323a72a4fd0b9ea1c13a7478e05'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                            value: 'returned'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd50464ddfb3849e3980c63063c368af3'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd58809f9ce494ec79628165f47058624'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd5ae198ac7954b8386927c98937d66fb'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'clothing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_number'
                        id: 'd6822943cfc847acad25c5165d2362f5'
                        key: {
                            category: 'x_2317378_aerofind_shift_handover'
                            prefix: 'SHF'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'd6e632eb4e2641b09a434a770ed5619d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'date_time_found'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'd6f3e3c93bfa46b69d63152c29787acd'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: 'brand'
                            position: '4'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd7bceea5fbd94755a036263d9b6ffe4c'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_notes'
                        }
                    },
                    {
                        table: 'sys_ui_list'
                        id: 'd7d03cdbcd024f25af11661b3f544567'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                            element: 'NULL'
                            relationship: 'NULL'
                            parent: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd7fd97af6cd3413b92034aba49c0c0d1'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'parking_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'd910d8ac52ed4455b2549a7b66ce1df0'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'match_record'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'd97ace05817c43c1a21b703259375acb'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                            value: 'critical'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'd9bc0a8b24794e5fa1f951ee9f8f37cc'
                        key: {
                            list_id: {
                                id: '6203cafca3cb4ede82427fb649573b38'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'da0b240634dd44179386e79e274b8b54'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            value: 'pending'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'da0d54cea14e43f78ea5a5fce7f6cc9a'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'db1d4d524f77460cac2fac2b24f73a85'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            value: 'under_review'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'db6501773fd746689fdde36ff327cc11'
                        key: {
                            sys_security_acl: 'ee5187e534284d1da4b3152ca5b8eece'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dccfd59cab5d460294b176205966af2d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'gate_number'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'dcd07850c4b04c46962d22093e804b96'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dd3b0b98bbd243459c1b59ff5942de33'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'requested_by'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dd5aca317f8b4cdc8241961ee6e9f664'
                        key: {
                            sys_security_acl: '14a25c05595e4cfd8e81bc1f536c4b51'
                            sys_user_role: {
                                id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                                key: {
                                    name: 'x_2317378_aerofind.supervisor'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ddce757dfec84104a99e19662a21cf3c'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                            value: 'reserved'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'dddd0f15749441108a001f4f18cfac9c'
                        key: {
                            list_id: {
                                id: '526e936105fe4479b943a6f6dd5cc297'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'claim_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'de414390bb42452384e0b512577fbcfb'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            value: 'success'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                        key: {
                            name: 'x_2317378_aerofind.agent'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'de671ea810674676935c6fadd2afda6e'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'de6f211e5e5d4742960a7b987da804c6'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'airport_lounge'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dea4a4cb19c4425988f5171a887cbafe'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verified_by'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'df2e0ed4d7734ddb975e279f4c9fbfe4'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'dff8b897d14e42779632dde17b04fc9b'
                        key: {
                            sys_security_acl: '839a0983e2a24b28849c290e7484d4f6'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'dffc84f888ac432ab95213ef7d352bfe'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'shift_date'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e0e30f5687fe4f4a846376a402b884c4'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'clothing'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e16cddd82a9846a7bc03f8c46c23fd38'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'additional_information'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e220632932064631bf31a04beae0c229'
                        key: {
                            sys_security_acl: '498aa89efaa349cbb8b99dedef4a2671'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'e25a97f3e2f94833865b6b0ea9eca87b'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_status'
                            value: 'timeout'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e2811e7d837013101ef4e160ceaad381'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'item'
                            position: '10'
                        }
                    },
                    {
                        table: 'sys_index'
                        id: 'e2c6c4e469da46e694bc7d025b1f7b38'
                        key: {
                            logical_table_name: 'x_2317378_aerofind_match_record'
                            col_name_string: 'lost_claim,found_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e37940a9dc844a1ead40793f793faf2b'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'release_date'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e3aa3e45c4f84dbf92e0c905664484a9'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'lost_claim'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e4fb18e6dfa646ca92a021c2d9d16349'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e5578f1dfb7440089ea58de46899d19d'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'e6811e7d837013101ef4e160ceaad37e'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'details'
                            position: '6'
                        }
                    },
                    {
                        table: 'sys_ux_lib_asset'
                        id: 'e709cfe827dd45bd85383298abcecb1e'
                        key: {
                            name: 'x_2317378_aerofind/operations.client'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e74d8292709c4c41ad179f371777ff7f'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_date'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'e7d479c8abfd45d3bbd282879a70579a'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'passenger'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'e85d7887b53044acbd1f57a7359e6a8a'
                        key: {
                            sys_security_acl: '9d494dc574a04444ac11d54fa571ab7a'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                        key: {
                            name: 'x_2317378_aerofind.staff'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e92f88c15770474ea53d75bb4e93e09f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'event_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e9d46da5cac341fabb36f034c811d59b'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'matching_characteristics'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'e9d605907c904503bae6275a7d087a92'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'work_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ea0568e0206c4b9d9e31a26c3ed01c2c'
                        key: {
                            sys_ui_section: {
                                id: '595f4480b7de457bb145cecafa60664b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Claim details'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.end_split'
                            position: '12'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ea811e7d837013101ef4e160ceaad37b'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: 'category'
                            position: '2'
                        }
                    },
                    {
                        table: 'sys_ui_section'
                        id: 'ea815a7d837013101ef4e160ceaad3c3'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            caption: 'NULL'
                            view: {
                                id: 'Default view'
                                key: {
                                    name: 'NULL'
                                }
                            }
                            sys_domain: 'global'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'eacd2a4b63874507add5ed231d672cdb'
                        key: {
                            list_id: {
                                id: '54eedd2406a74dcf85a4fdf0fe15b81a'
                                key: {
                                    name: 'x_2317378_aerofind_shift_handover'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'incoming_staff'
                        }
                    },
                    {
                        table: 'sys_ui_page'
                        id: 'eb13295b15fd49d2b758f5afbc9fc0bf'
                        key: {
                            endpoint: 'x_2317378_aerofind_desk.do'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'eb6a118fb48e4ee58c804fac467149d3'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'requested_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ee36df14c4984f1db09f694f7ca74624'
                        key: {
                            list_id: {
                                id: 'd7d03cdbcd024f25af11661b3f544567'
                                key: {
                                    name: 'x_2317378_aerofind_found_item'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'terminal'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ee41d867250e4fdb984ce2084ec21e57'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'review_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ee56945ef2724a6f847557a47da1d629'
                        key: {
                            list_id: {
                                id: '526e936105fe4479b943a6f6dd5cc297'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'category'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'ee811e7d837013101ef4e160ceaad378'
                        key: {
                            sys_ui_section: {
                                id: 'ea815a7d837013101ef4e160ceaad3c3'
                                key: {
                                    name: 'x_2317378_aerofind_property'
                                    caption: 'NULL'
                                    view: 'Default view'
                                    sys_domain: 'global'
                                }
                            }
                            element: '.begin_split'
                            position: '0'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'ef0cc912180f4a769b3652be12db51d0'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'item_status'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ef4c414bb54545a38ee1584bb0dc19d6'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                            value: 'medium'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'ef6531f5f90446feb764078494f71a22'
                        key: {
                            list_id: {
                                id: 'd3f2328e1e5f4e1c97ce841e7f593628'
                                key: {
                                    name: 'x_2317378_aerofind_release_request'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'found_item'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'ef8f18cfe9cd44bd8b99861f41139044'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'gate_number'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'ef9306f2b3034e71b138aaca2d96b46d'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'category'
                            value: 'keys'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'efc63bb2fcf34041a5963a9ad0b06322'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'handover_status'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f06a5d5b93d54b99967aabc6aa722a43'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'found_item'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f0fe2a3429a446709221f2ffd6043faa'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'NULL'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f128728f659f4f7abf91044288cca40d'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'claim_status'
                            value: 'rejected'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'ua_table_licensing_config'
                        id: 'f24a50ef2fb640ebbb4b268c63f34c1b'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f3161522b5cf4fdebecc4f67db8b63fc'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'verification_notes'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f409999f78324af1bf0ef4b79d9b9d7a'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'category'
                            value: 'jewelry'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_user_role'
                        id: 'f45c0e3550c1460ab2c3a3f24e93c4c6'
                        key: {
                            name: 'x_2317378_aerofind.supervisor'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f54414d6083d4c88995d2a7a67bab224'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            value: 'electronics'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_choice_set'
                        id: 'f55e2bf9bb5944019447df5de97a60f0'
                        key: {
                            name: 'x_2317378_aerofind_shift_handover'
                            element: 'priority'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f5a38ac0aba548d096db1ef8e6af09fc'
                        deleted: true
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'priority'
                            value: 'high'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f68843ddb35f4491896bada85576151f'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'reviewed_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f72cb6dfdac649f58415c1b45941d317'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
                            value: 'documents'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f735b281ab734ed38891b7112e15c2d1'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'execution_date'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_element'
                        id: 'f75531a5b8e34a238b97013de7dce111'
                        key: {
                            sys_ui_section: {
                                id: '3e1a9e67c4e6406fa34c69b03d0ac42b'
                                key: {
                                    name: 'x_2317378_aerofind_lost_claim'
                                    caption: 'Staff tracking'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                }
                            }
                            element: '.split'
                            position: '3'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f7c419f5f08a4829b56478f41bde44e8'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'terminal'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f814cec253a04301b3f8eafc2f633e4a'
                        key: {
                            name: 'x_2317378_aerofind_ai_log'
                            element: 'processing_time'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'f88c4e8e11e640f4bd5193e579e11546'
                        key: {
                            name: 'x_2317378_aerofind_lost_claim'
                            element: 'lost_location'
                            value: 'immigration_area'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'f8f2d13e250b40acab0c1fa5940a1652'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_by'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_ui_list_element'
                        id: 'f9e0bc27ea1249788d8dfaf11178a785'
                        key: {
                            list_id: {
                                id: '571cf6beae134138a9198bc5ad365135'
                                key: {
                                    name: 'x_2317378_aerofind_match_record'
                                    view: {
                                        id: 'Default view'
                                        key: {
                                            name: 'NULL'
                                        }
                                    }
                                    sys_domain: 'global'
                                    element: 'NULL'
                                    relationship: 'NULL'
                                    parent: 'NULL'
                                }
                            }
                            element: 'match_method'
                        }
                    },
                    {
                        table: 'item_option_new'
                        id: 'fa9987aea2d843b1ad8111d22667c4ef'
                        key: {
                            cat_item: 'f5681eb3fa1d4d3fa5123ea7a7d5f26e'
                            variable_set: 'NULL'
                            name: 'unique_features'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'faa05b04ff764b3b9b18f258130593a5'
                        key: {
                            sys_security_acl: '54428231620949c8af6a33165940743b'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_documentation'
                        id: 'faad95a03fb346f8a570c0c7f8cdede3'
                        key: {
                            name: 'x_2317378_aerofind_release_request'
                            element: 'match_record'
                            language: 'en'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'fb44f79c6bf84d18be79b18759e26d31'
                        key: {
                            sys_security_acl: '9d494dc574a04444ac11d54fa571ab7a'
                            sys_user_role: {
                                id: 'e8acecbab4744c21aa9fef01f5d64f3b'
                                key: {
                                    name: 'x_2317378_aerofind.staff'
                                }
                            }
                        }
                    },
                    {
                        table: 'sys_choice'
                        id: 'fc13e879bf8244d18375b62aa3e44eda'
                        key: {
                            name: 'x_2317378_aerofind_found_item'
                            element: 'found_location'
                            value: 'boarding_gate'
                            language: 'en'
                            dependent_value: 'NULL'
                        }
                    },
                    {
                        table: 'sys_dictionary'
                        id: 'fcb4d874d2ab4eee8a55dacf71338c79'
                        key: {
                            name: 'x_2317378_aerofind_match_record'
                            element: 'NULL'
                        }
                    },
                    {
                        table: 'sys_security_acl_role'
                        id: 'ff5b89eb7fa84afa92956f0fe08a03b2'
                        key: {
                            sys_security_acl: 'beca4ea1266a46e397729c276e325272'
                            sys_user_role: {
                                id: '09705212352943a6ad26311f66464da0'
                                key: {
                                    name: 'x_2317378_aerofind.admin'
                                }
                            }
                        }
                    },
                ]
            }
        }
    }
}
