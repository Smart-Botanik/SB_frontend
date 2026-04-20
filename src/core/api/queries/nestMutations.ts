import { gql } from "graphql-request";

export const CREATE_PLANT_EVENT_MUTATION = gql`
  mutation CreatePlantNestEvent($plantId: ID!, $actionPath: String!, $payloadJson: String!) {
    createPlantEvent(plantId: $plantId, actionPath: $actionPath, payloadJson: $payloadJson) {
      id
      name
      updatedAt
    }
  }
`;
