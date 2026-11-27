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
                    bfd11e3d837013101ef4e160ceaad363: {
                        table: 'sys_scope_privilege'
                        id: 'bfd11e3d837013101ef4e160ceaad363'
                    }
                    bom_json: {
                        table: 'sys_module'
                        id: '67b189a612984758927ee1a2d613b208'
                    }
                    desk_access: {
                        table: 'sys_security_acl'
                        id: '187be61acb5446c1a09aeb9898d59b58'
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
                    require_handoff: {
                        table: 'sys_script'
                        id: 'e594ee7baa3f4a15addcd62ccb7c9c21'
                    }
                    review_candidates: {
                        table: 'sys_ui_action'
                        id: 'c84bff96ae7e4563839a777294de7ad7'
                    }
                    src_server_script_js: {
                        table: 'sys_module'
                        id: '2ebfabb3a58548c3aa114c6285022bc3'
                    }
                }
                composite: [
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
                        table: 'sys_dictionary'
                        id: '09e366b6c556416c86e05db92e8c572a'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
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
                        table: 'sys_choice_set'
                        id: '174dcdd704a74706ac25b1bfbbbee1de'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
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
                        table: 'sys_choice_set'
                        id: '1d18d94ecfba4e98adb63e6f8f4c804d'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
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
                        table: 'sys_dictionary'
                        id: '277d8b91bd474f1293217e900fdd7edf'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'handoff_notes'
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
                        table: 'sys_documentation'
                        id: '40b8c3b6533440a79e4d141c8a3f779b'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'location_detail'
                            language: 'en'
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
                        id: '45e90de3697a46a4a46d797250e75511'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'status'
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
                        table: 'sys_dictionary'
                        id: '524a17966b894c3a9fa6f73114ea299f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'event_date'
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
                        table: 'sys_choice_set'
                        id: '5a117652c1eb443ca2dea3f84288da03'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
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
                        id: '64a1fffbb2574107a7cfd98869f4278f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'report_type'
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
                        table: 'sys_choice_set'
                        id: '74653107fcf5483abf42acac670ba0fe'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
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
                        table: 'sys_dictionary'
                        id: '78448a16f4ef4e8c8c78d6a302d712f2'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'item'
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
                        table: 'sys_documentation'
                        id: '7cae2acaf4f34cf58987b6465a5f3672'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'custody'
                            language: 'en'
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
                        table: 'ua_table_licensing_config'
                        id: '82b467e04fc044499512939d89180d48'
                        key: {
                            name: 'x_2317378_aerofind_property'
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
                        table: 'sys_documentation'
                        id: '9ca5b1f9e2294904adcb7f616f173d82'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'details'
                            language: 'en'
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
                        table: 'sys_documentation'
                        id: 'c44f96e1dcb74001b9144ddb98423dae'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'terminal'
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
                        table: 'sys_user_role'
                        id: 'de5e4f47e75b4452a12589bfe1cfdbbc'
                        key: {
                            name: 'x_2317378_aerofind.agent'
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
                        table: 'sys_dictionary'
                        id: 'e4fb18e6dfa646ca92a021c2d9d16349'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'category'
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
                        table: 'sys_documentation'
                        id: 'e92f88c15770474ea53d75bb4e93e09f'
                        key: {
                            name: 'x_2317378_aerofind_property'
                            element: 'event_date'
                            language: 'en'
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
                        table: 'sys_ui_page'
                        id: 'eb13295b15fd49d2b758f5afbc9fc0bf'
                        key: {
                            endpoint: 'x_2317378_aerofind_desk.do'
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
                ]
            }
        }
    }
}
