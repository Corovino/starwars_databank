import { gql } from "@apollo/client";

export const GET_CHARACTERS = gql`
  query GetCharacters {
    allPeople {
      people {
        id
        name
        birthYear
        gender
      }
    }
  }
`;

export const GET_CHARACTER_DETAIL = gql`
  query GetCharacterDetail($id: ID!) {
    person(id: $id) {
      id
      name
      birthYear
      gender
      height
      filmConnection {
        films {
          title
          director
          planetConnection {
            planets {
              name
            }
          }
        }
      }
    }
  }
`;
