import { gql } from "graphql-request";

export const READ_PLANT_EVENTS_QUERY = gql`
  query ReadPlantEventsQuery(
    $filters: PlantEventFiltersInput
    $pagination: PaginationArg
    $sort: [String]
  ) {
    plantEvents_connection(filters: $filters, pagination: $pagination, sort: $sort) {
      nodes {
        documentId
        eventDate
        type
        payload {
          __typename
          ... on ComponentEventsEnvironment {
            humidity
            lightSchedule
            temperature {
              value
              unit
            }
            description
            photos {
              documentId
              url
              name
            }
          }
          ... on ComponentEventsTraining {
            technique
            description
          }
          ... on ComponentEventsWatering {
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
            nutrients {
              nutrient_amount {
                value
                unit
              }
              product {
                documentId
                name
              }
            }
          }
          ... on ComponentEventsNote {
            title
            description
            photos {
              documentId
              url
              name
            }
          }
          ... on ComponentEventsMeasurement {
            height
            description
          }
          ... on ComponentEventsHealth {
            issueCategory
            severity
            affectedParts
            symptoms
            treatment
            isResolved
            photos {
              documentId
              url
              name
            }
          }
          ... on ComponentEventsPhaseDetails {
            phase
            comment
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

export const CREATE_PLANT_EVENT_MUTATION = gql`
  mutation CreatePlantEventMutation($data: PlantEventInput!) {
    createPlantEvent(data: $data) {
      documentId
      eventDate
      type
    }
  }
`;

export const UPDATE_PLANT_EVENT_MUTATION = gql`
  mutation UpdatePlantEventMutation($id: ID!, $data: PlantEventInput!) {
    updatePlantEvent(id: $id, data: $data) {
      documentId
      eventDate
      type
    }
  }
`;
