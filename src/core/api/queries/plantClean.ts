import { gql } from "graphql-request";

export const CLEAN_PLANTS_QUERY = gql`
  query CleanPlants($limit: Int, $offset: Int) {
    plants(limit: $limit, offset: $offset) {
      id
      name
      createdAt
      updatedAt
    }
  }
`;

export const CLEAN_CREATE_PLANT_MUTATION = gql`
  mutation CleanCreatePlant($input: CreatePlantInput!) {
    createPlant(input: $input) {
      id
      name
      createdAt
      updatedAt
    }
  }
`;
