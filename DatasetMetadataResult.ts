// Copyright © 2022 Paul Tavitian

export default interface DatasetMetadataResult {
    author: string;
    creator_user_id: string;
    data_state: string;
    dctype: string;
    id: string;
    isopen: boolean;
    jurisdiction: string;
    metadata_created: string;
    metadata_modified: string;
    name: string;
    notes: string;
    num_resources: number;
    num_tags: number;
    owner_org: string;
    private: boolean;
    title: string;
    type: string;
}
