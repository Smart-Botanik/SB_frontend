import { gql } from "graphql-request";

export const READ_PLANTS_QUERY = gql`
  query ReadPlantsQuery {
    plants {
      documentId
      title
      diary {
        documentId
      }
      batch {
        documentId
        title
        code
      }
      current_location {
        documentId
        name
      }
    }
  }
`;

export const READ_DIARY_PLANTS_QUERY = gql`
  query ReadDiaryPlantsQuery($diaryId: ID!) {
    plants(filters: { diary: { documentId: { eq: $diaryId } } }) {
      documentId
      title
      startedAt
      birth_date
      createdAt
      batch {
        documentId
        title
        code
      }
      current_location {
        documentId
        name
      }
      product {
        documentId
        name
      }
    }
  }
`;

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
      light_cycle
      batch {
        documentId
        title
        code
      }
      current_location {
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
