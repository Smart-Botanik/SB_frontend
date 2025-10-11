import { gql } from "graphql-request";

// brands
export const READ_BRANDS_QUERY = gql`
  query ReadBrandsQuery(
    $pagination: PaginationArg
    $category: String
    $query: String
  ) {
    brands(
      pagination: $pagination
      filters: { name: { contains: $query }, category: { eq: $category } }
    ) {
      avatar {
        url
      }
      name
      category
      documentId
    }
  }
`;

// diaries
export const READ_DIARIES_PREVIEW_QUERY = gql`
  query DiariesPreviewQuery($pagination: PaginationArg) {
    diaries(pagination: $pagination) {
      title
      description
      documentId
      poster {
        url
      }
    }
  }
`;

export const READ_DIARY_QUERY = gql`
  query DiaryQuery($documentId: ID!) {
    diary(documentId: $documentId) {
      plants {
        brand {
          avatar {
            url
          }
          name
          category
          documentId
        }
      }
      documentId
      notes {
        documentId
      }
      poster {
        url
      }
      substrates {
        name
        documentId
      }
      title
    }
  }
`;

export const CREATE_DIARY_MUTATION = gql`
  mutation CreateDiaryMutation($data: DiaryInput!) {
    createDiary(data: $data) {
      bloomLamps {
        documentId
      }
      description
      plants {
        documentId
      }
      title
      vegetationLamps {
        documentId
      }
      wateringType
      poster {
        documentId
      }
      roomType
    }
  }
`;

export const UPDATE_DIARY_MUTATION = gql`
  mutation UpdateDiary($documentId: ID!, $data: DiaryInput!) {
    updateDiary(documentId: $documentId, data: $data) {
      bloomLamps {
        documentId
      }
      vegetationLamps {
        documentId
      }
      poster {
        documentId
      }
      description
      roomType
      plants {
        documentId
      }
      title
      wateringType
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
