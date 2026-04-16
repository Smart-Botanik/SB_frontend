import { gql } from "graphql-request";

export const CLEAN_DIARIES_QUERY = gql`
  query CleanDiaries($limit: Int, $offset: Int) {
    diaries(limit: $limit, offset: $offset) {
      id
      title
      body
      createdAt
      updatedAt
      plants {
        id
        name
      }
      locations {
        id
        name
        status
      }
    }
  }
`;

export const CLEAN_DIARY_QUERY = gql`
  query CleanDiary($id: ID!) {
    diary(id: $id) {
      id
      title
      body
      createdAt
      updatedAt
      plants {
        id
        name
      }
      locations {
        id
        name
        status
      }
    }
  }
`;

export const CLEAN_CREATE_DIARY_MUTATION = gql`
  mutation CleanCreateDiary($input: CreateDiaryInput!) {
    createDiary(input: $input) {
      id
    }
  }
`;

export const CLEAN_UPDATE_DIARY_MUTATION = gql`
  mutation CleanUpdateDiary($id: ID!, $input: UpdateDiaryInput!) {
    updateDiary(id: $id, input: $input) {
      id
    }
  }
`;

export const CLEAN_DELETE_DIARY_MUTATION = gql`
  mutation CleanDeleteDiary($id: ID!) {
    deleteDiary(id: $id)
  }
`;
