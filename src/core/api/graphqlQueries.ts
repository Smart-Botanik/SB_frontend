import { gql } from "graphql-request";

// brands
export const READ_BRANDS_QUERY = gql`
  query ReadBrandsQuery($pagination: PaginationArg, $category: String, $query: String) {
    brands_connection(
      pagination: $pagination
      filters: { name: { contains: $query }, category: { eq: $category } }
    ) {
      nodes {
        avatar {
          url
        }
        name
        category
        documentId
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

// diaries
export const READ_DIARIES_PREVIEW_QUERY = gql`
  query DiariesPreviewQuery($pagination: PaginationArg, $sort: [String]) {
    diaries_connection(pagination: $pagination, sort: $sort) {
      nodes {
        title
        description
        documentId
        createdAt
        poster {
          url
        }
        plants {
          name
          documentId
          avatar {
            url
          }
          brand {
            name
            documentId
            avatar {
              url
            }
            category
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

// Запрос для получения общего количества дневников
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
      startedAt
      roomType
      wateringType
      poster {
        url
      }
      plants {
        name
        category
        documentId
        brand {
          avatar {
            url
          }
          name
          category
          documentId
        }
      }
      substrates {
        documentId
        name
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

// @todo проверить нужен ли plants в запросе при создании
export const CREATE_DIARY_MUTATION = gql`
  mutation CreateDiaryMutation($data: DiaryInput!) {
    createDiary(data: $data) {
      documentId
      title
      description
      createdAt
      startedAt
      poster {
        url
      }
      plants {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      vegetationLamps {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      wateringType
      roomType
      bloomLamps {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      substrates {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
    }
  }
`;

export const UPDATE_DIARY_MUTATION = gql`
  mutation UpdateDiary($documentId: ID!, $data: DiaryInput!) {
    updateDiary(documentId: $documentId, data: $data) {
      documentId
      title
      description
      createdAt
      poster {
        url
      }
      plants {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      wateringType
      roomType
      vegetationLamps {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      bloomLamps {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
      substrates {
        name
        category
        documentId
        avatar {
          url
        }
        brand {
          name
          documentId
          avatar {
            url
          }
          category
        }
      }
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

// user
export const GET_CURRENT_USER_QUERY = gql`
  query CurrentUser {
    me {
      id
      username
      email
    }
  }
`;

export const UPDATE_USER_MUTATION = gql`
  mutation UpdateUser($data: UpdateUserInput!) {
    updateUser(data: $data) {
      id
      username
      email
    }
  }
`;

export const LOGIN_MUTATION = gql`
  mutation Login($input: UsersPermissionsLoginInput!) {
    login(input: $input) {
      jwt
      user {
        id
        username
        email
      }
    }
  }
`;

export const REGISTER_MUTATION = gql`
  mutation Register($input: UsersPermissionsRegisterInput!) {
    register(input: $input) {
      jwt
      user {
        id
        username
        email
      }
    }
  }
`;

// products
export const READ_PRODUCTS_QUERY = gql`
  query ReadProductsQuery($pagination: PaginationArg, $filters: ProductFiltersInput) {
    products_connection(pagination: $pagination, filters: $filters) {
      nodes {
        name
        avatar {
          url
        }
        brand {
          name
          documentId
        }
        category
        documentId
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

export const READ_PRODUCT_QUERY = gql`
  query ReadProductQuery($documentId: ID!) {
    product(documentId: $documentId) {
      documentId
      name
      category
      brand {
        name
        documentId
        category
        avatar {
          url
        }
      }
    }
  }
`;

// notes
export const CREATE_NOTE_MUTATION = gql`
  mutation CreateNoteMutation($data: NoteInput!) {
    createNote(data: $data) {
      documentId
      title
      description
      poster {
        url
      }
      diary {
        documentId
      }
      dayOrder
      period
      weekOrder
      height
      humidity
      lightSchedule
      temperature {
        value
        unit
      }
      tags {
        documentId
        name
        icon {
          url
        }
      }
      watering {
        drainage {
          ph {
            value
            unit
          }
          tds {
            value
            unit
          }
          volume {
            value
            unit
          }
        }
        solution {
          ph {
            value
            unit
          }
          tds {
            value
            unit
          }
          volume {
            value
            unit
          }
        }
        nutrients {
          nutrient_amount {
            value
            unit
          }
          product {
            documentId
            brand {
              documentId
              name
              avatar {
                url
              }
              category
            }
            category
            avatar {
              url
            }
            name
          }
        }
      }
    }
  }
`;

export const UPDATE_NOTE_MUTATION = gql`
  mutation UpdateNoteMutation($documentId: ID!, $data: NoteInput!) {
    updateNote(documentId: $documentId, data: $data) {
      documentId
      title
      description
      poster {
        url
      }
      diary {
        documentId
      }
      dayOrder
      period
      weekOrder
      height
      humidity
      lightSchedule
      temperature {
        value
        unit
      }
      tags {
        documentId
      }
      watering {
        drainage {
          ph {
            value
            unit
          }
          tds {
            value
            unit
          }
          volume {
            value
            unit
          }
        }
        solution {
          ph {
            value
            unit
          }
          tds {
            value
            unit
          }
          volume {
            value
            unit
          }
        }
        nutrients {
          nutrient_amount {
            value
            unit
          }
          product {
            documentId
          }
        }
      }
    }
  }
`;

export const DELETE_NOTE_MUTATION = gql`
  mutation DeleteNoteMutation($documentId: ID!) {
    deleteNote(documentId: $documentId) {
      documentId
    }
  }
`;

export const READ_NOTES_QUERY = gql`
  query ReadNotesPreviewsQuery(
    $pagination: PaginationArg
    $filters: NoteFiltersInput
    $sort: [String]
  ) {
    notes_connection(pagination: $pagination, filters: $filters, sort: $sort) {
      nodes {
        documentId
        title
        description
        poster {
          url
        }
        diary {
          documentId
        }
        dayOrder
        period
        weekOrder
        height
        humidity
        lightSchedule
        tags {
          documentId
          name
          icon {
            url
          }
        }
        temperature {
          value
          unit
        }
        watering {
          id
          drainage {
            ph {
              value
              unit
            }
            tds {
              value
              unit
            }
            volume {
              value
              unit
            }
          }
          solution {
            ph {
              value
              unit
            }
            tds {
              value
              unit
            }
            volume {
              value
              unit
            }
          }
          nutrients {
            id
            nutrient_amount {
              value
              unit
            }
            product {
              documentId
              brand {
                documentId
                name
                avatar {
                  url
                }
                category
              }
              category
              avatar {
                url
              }
              name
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

export const READ_LAST_NOTE_QUERY = gql`
  query ReadLastNoteQuery($filters: NoteFiltersInput, $sort: [String]) {
    notes_connection(pagination: { page: 1, pageSize: 1 }, filters: $filters, sort: $sort) {
      nodes {
        documentId
        title
        description
        poster {
          url
        }
        diary {
          documentId
        }
        dayOrder
        period
        weekOrder
        height
        humidity
        lightSchedule
        dayDate
        temperature {
          value
          unit
        }
        tags {
          documentId
          name
          icon {
            url
          }
        }
        watering {
          id
          drainage {
            ph {
              value
              unit
            }
            tds {
              value
              unit
            }
            volume {
              value
              unit
            }
          }
          solution {
            ph {
              value
              unit
            }
            tds {
              value
              unit
            }
            volume {
              value
              unit
            }
          }
          nutrients {
            id
            nutrient_amount {
              value
              unit
            }
            product {
              documentId
              brand {
                documentId
                name
                avatar {
                  url
                }
                category
              }
              category
              avatar {
                url
              }
              name
            }
          }
        }
      }
    }
  }
`;

export const READ_TAGS_QUERY = gql`
  query ReadTagsQuery {
    tags {
      documentId
      name
      icon {
        url
      }
      type
    }
  }
`;
