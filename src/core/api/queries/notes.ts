import { gql } from "graphql-request";

export const CREATE_NOTE_MUTATION = gql`
  mutation CreateNoteMutation($data: NoteInput!) {
    createNote(data: $data) {
      documentId
    }
  }
`;

export const UPDATE_NOTE_MUTATION = gql`
  mutation UpdateNoteMutation($documentId: ID!, $data: NoteInput!) {
    updateNote(documentId: $documentId, data: $data) {
      documentId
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
        plant {
          documentId
        }
        dayOrder
        dayDate
        period
        weekOrder
        height
        humidity
        lightSchedule
        techniques
        tags {
          documentId
          name
          icon {
            url
          }
        }
        photos {
          documentId
          name
          url
          width
          height
          formats
        }
        temperature {
          value
          unit
        }
        watering {
          id
          createdTime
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
        plant {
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
          createdTime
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
