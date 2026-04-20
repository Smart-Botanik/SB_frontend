import { gql } from "graphql-request";

const LOCATION_LIST_FIELDS = `
  id
  name
  status
  type
  subType
  wateringType
  description
  capacity
  occupiedSlots
`;

export const READ_LOCATIONS_QUERY = gql`
  query ReadLocationsQuery($limit: Int, $offset: Int) {
    locations(limit: $limit, offset: $offset) {
      ${LOCATION_LIST_FIELDS}
    }
  }
`;

export const READ_LOCATION_QUERY = gql`
  query ReadLocationQuery($id: ID!) {
    location(id: $id) {
      ${LOCATION_LIST_FIELDS}
      specBlocks {
        id
        position
        kind
        lighting {
          vegetationLamps
          bloomLamps
        }
        enclosure {
          product {
            id
            name
          }
          width
          height
          depth
        }
        space {
          width
          height
          depth
        }
        area {
          width
          depth
        }
      }
      plants {
        id
        name
      }
      diaries {
        id
        title
      }
    }
  }
`;

export const CREATE_LOCATION_MUTATION = gql`
  mutation CreateLocationMutation($input: CreateLocationInput!) {
    createLocation(input: $input) {
      id
      name
    }
  }
`;

export const UPDATE_LOCATION_MUTATION = gql`
  mutation UpdateLocationMutation($id: ID!, $input: UpdateLocationInput!) {
    updateLocation(id: $id, input: $input) {
      id
      name
    }
  }
`;

export const DELETE_LOCATION_MUTATION = gql`
  mutation DeleteLocationMutation($id: ID!) {
    deleteLocation(id: $id)
  }
`;
