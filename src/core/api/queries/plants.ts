import { gql } from "graphql-request";

export const READ_PLANT_QUERY = gql`
  query ReadPlantQuery($documentId: ID!) {
    plant(documentId: $documentId) {
      documentId
      title
      description
      startedAt
      potType
      potSize
      period
      periodDays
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
          avatar {
            url
          }
          category
        }
      }
    }
  }
`;

export const CREATE_PLANT_MUTATION = gql`
  mutation CreatePlantMutation($data: PlantInput!) {
    createPlant(data: $data) {
      documentId
    }
  }
`;

export const UPDATE_PLANT_MUTATION = gql`
  mutation UpdatePlantMutation($documentId: ID!, $data: PlantInput!) {
    updatePlant(documentId: $documentId, data: $data) {
      documentId
    }
  }
`;

export const DELETE_PLANT_MUTATION = gql`
  mutation DeletePlantMutation($documentId: ID!) {
    deletePlant(documentId: $documentId) {
      documentId
    }
  }
`;
