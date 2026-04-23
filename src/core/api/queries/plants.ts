import { gql } from "graphql-request";

export const READ_PLANTS_QUERY = gql`
  query ReadPlantsQuery {
    plants {
      id
      name
      diaryId
      groupId
      group {
        id
        name
      }
      current
      location {
        id
        name
      }
    }
  }
`;

export const READ_DIARY_PLANTS_QUERY = gql`
  query ReadDiaryPlantsQuery {
    plants {
      id
      name
      diaryId
      groupId
      createdAt
      updatedAt
      group {
        id
        name
      }
      location {
        id
        name
      }
      current
    }
  }
`;

export const READ_PLANT_QUERY = gql`
  query ReadPlantQuery($id: ID!) {
    plant(id: $id) {
      id
      name
      diaryId
      groupId
      locationId
      createdAt
      updatedAt
      group {
        id
        name
      }
      location {
        id
        name
      }
      current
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
