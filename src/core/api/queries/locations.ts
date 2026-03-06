import { gql } from "graphql-request";

export const READ_LOCATIONS_QUERY = gql`
  query ReadLocationsQuery {
    locations {
      documentId
      name
      status
      type
      environment
      wateringType
      specs {
        __typename
        ... on ComponentLocationSpecsLighting {
          vegetation_lamps {
            product {
              documentId
              name
            }
            type
            wattage
            width
            length
            thickness
            count
          }
          bloom_lamps {
            product {
              documentId
              name
            }
            type
            wattage
            width
            length
            thickness
            count
          }
        }
        ... on ComponentLocationSpecsEnclosure {
          product
          width
          height
          depth
          capacity
        }
        ... on ComponentLocationSpecsSpace {
          width
          height
          depth
          capacity
        }
        ... on ComponentLocationSpecsArea {
          width
          depth
          capacity
        }
      }
      description
    }
  }
`;

export const READ_LOCATIONS_ACTIVE_QUERY = gql`
  query ReadLocationsActiveQuery($filters: LocationFiltersInput) {
    locations(filters: $filters) {
      documentId
      name
      status
      type
      environment
      wateringType
      specs {
        __typename
        ... on ComponentLocationSpecsLighting {
          vegetation_lamps {
            product {
              documentId
              name
            }
            type
            wattage
            width
            length
            thickness
            count
          }
          bloom_lamps {
            product {
              documentId
              name
            }
            type
            wattage
            width
            length
            thickness
            count
          }
        }
        ... on ComponentLocationSpecsEnclosure {
          product
          width
          height
          depth
          capacity
        }
        ... on ComponentLocationSpecsSpace {
          width
          height
          depth
          capacity
        }
        ... on ComponentLocationSpecsArea {
          width
          depth
          capacity
        }
      }
      description
    }
  }
`;

export const CREATE_LOCATION_MUTATION = gql`
  mutation CreateLocationMutation($data: LocationInput!) {
    createLocation(data: $data) {
      documentId
    }
  }
`;

export const UPDATE_LOCATION_MUTATION = gql`
  mutation UpdateLocationMutation($documentId: ID!, $data: LocationInput!) {
    updateLocation(documentId: $documentId, data: $data) {
      documentId
    }
  }
`;

export const DELETE_LOCATION_MUTATION = gql`
  mutation DeleteLocationMutation($documentId: ID!) {
    deleteLocation(documentId: $documentId) {
      documentId
    }
  }
`;
