import { gql } from "graphql-request";

export const READ_DIARIES_PREVIEW_QUERY = gql`
  query DiariesPreviewQuery($pagination: PaginationArg, $sort: [String]) {
    diaries_connection(pagination: $pagination, sort: $sort) {
      nodes {
        title
        description
        createdAt
        documentId
        poster {
          url
        }
        plants {
          documentId
          title
          light_cycle
          location {
            documentId
            name
          }
          product {
            documentId
            name
            category
            avatar {
              url
            }
            brand {
              documentId
              name
              category
              avatar {
                url
              }
            }
          }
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
      roomType
      wateringType
      plants {
        documentId
        startedAt
        title
        potType
        potSize
        period
        periodDays
        light_cycle
        location {
          documentId
          name
        }
        product {
          documentId
          name
          category
          avatar {
            url
          }
          brand {
            documentId
            name
            category
            avatar {
              url
            }
          }
        }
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
      bloomLamps {
        documentId
        name
        properties {
          power
          type
        }
        brand {
          name
          documentId
          avatar {
            url
          }
        }
        category
        avatar {
          url
        }
      }
      vegetationLamps {
        documentId
        name
        properties {
          power
          type
        }
        brand {
          name
          documentId
          avatar {
            url
          }
        }
        category
        avatar {
          url
        }
      }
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
