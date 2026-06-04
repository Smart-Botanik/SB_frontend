import { gql } from "graphql-request";

export const CLEAN_PLANTS_QUERY = gql`
  query CleanPlants($limit: Int, $offset: Int) {
    plants(limit: $limit, offset: $offset) {
      id
      name
      groupId
      group {
        id
        name
      }
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_PLANT_GROUPS_QUERY = gql`
  query CleanPlantGroups($limit: Int, $offset: Int) {
    plantGroups(limit: $limit, offset: $offset) {
      id
      name
      diaryId
      status
      createdAt
      updatedAt
      plants {
        id
        name
        createdAt
        current
      }
    }
  }
`;

export const CLEAN_CREATE_PLANT_MUTATION = gql`
  mutation CleanCreatePlant($input: CreatePlantInput!) {
    createPlant(input: $input) {
      id
      name
      groupId
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_CREATE_PLANTS_MUTATION = gql`
  mutation CleanCreatePlants($input: CreatePlantsInput!) {
    createPlants(input: $input) {
      id
      name
      groupId
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_CREATE_PLANT_GROUP_MUTATION = gql`
  mutation CleanCreatePlantGroup($input: CreatePlantGroupInput!) {
    createPlantGroup(input: $input) {
      id
      name
      diaryId
      status
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_UPDATE_PLANT_GROUP_MUTATION = gql`
  mutation CleanUpdatePlantGroup($id: ID!, $input: UpdatePlantGroupInput!) {
    updatePlantGroup(id: $id, input: $input) {
      id
      name
      diaryId
      status
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_UPDATE_PLANT_MUTATION = gql`
  mutation CleanUpdatePlant($id: ID!, $input: UpdatePlantInput!) {
    updatePlant(id: $id, input: $input) {
      id
      name
      groupId
      diaryId
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_DELETE_PLANT_MUTATION = gql`
  mutation CleanDeletePlant($id: ID!) {
    deletePlant(id: $id)
  }
`;
