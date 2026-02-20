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
              documentId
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
