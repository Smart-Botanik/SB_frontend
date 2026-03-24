import { gql } from "graphql-request";

export const READ_DIARIES_PREVIEW_QUERY = gql`
  query DiariesPreviewQuery($pagination: PaginationArg, $sort: [String]) {
    diaries_connection(pagination: $pagination, sort: $sort) {
      nodes {
        title
        description
        createdAt
        documentId
        locations {
          documentId
          name
        }
        poster {
          url
        }
      }
      pageInfo {
        total
        page
        pageSize
        pageCount
      }
    }
  }
`;

export const GET_DIARIES_COUNT_QUERY = gql`
  query GetDiariesCountQuery {
    diaries(pagination: { limit: 1 }) {
      title
    }
  }
`;

export const READ_DIARY_QUERY = gql`
  query DiaryQuery($documentId: ID!) {
    diary(documentId: $documentId) {
      documentId
      title
      description
      createdAt
      locations {
        documentId
        name
      }
      # substrates {
      #   documentId
      #   name
      #   brand {
      #     name
      #     documentId
      #     avatar {
      #       url
      #     }
      #   }
      #   category
      #   avatar {
      #     url
      #   }
      # }
    }
  }
`;

export const CREATE_DIARY_MUTATION = gql`
  mutation CreateDiaryMutation($data: DiaryInput!) {
    createDiary(data: $data) {
      documentId
    }
  }
`;

export const UPDATE_DIARY_MUTATION = gql`
  mutation UpdateDiary($documentId: ID!, $data: DiaryInput!) {
    updateDiary(documentId: $documentId, data: $data) {
      documentId
    }
  }
`;

export const DELETE_DIARY_MUTATION = gql`
  mutation DeleteDiary($documentId: ID!) {
    deleteDiary(documentId: $documentId) {
      documentId
    }
  }
`;
