import { gql } from "graphql-request";

export const READ_LOCATIONS_QUERY = gql`
  query ReadLocationsQuery {
    locations {
      documentId
      name
      status
      type
      environment: sub_type
      wateringType
      capacity
      occupied_slots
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
          product {
            documentId
            name
          }
          width
          height
          depth
        }
        ... on ComponentLocationSpecsSpace {
          width
          height
          depth
        }
        ... on ComponentLocationSpecsArea {
          width
          depth
        }
        ... on ComponentLocationSpecsAirFilter {
          product {
            documentId
            name
          }
          airflowCapacity
          filterType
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
      environment: sub_type
      wateringType
      capacity
      occupied_slots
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
          product {
            documentId
            name
          }
          width
          height
          depth
        }
        ... on ComponentLocationSpecsSpace {
          width
          height
          depth
        }
        ... on ComponentLocationSpecsArea {
          width
          depth
        }
        ... on ComponentLocationSpecsAirFilter {
          product {
            documentId
            name
          }
          airflowCapacity
          filterType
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
