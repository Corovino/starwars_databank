import { client } from "../graphql/client";
import { GET_CHARACTERS, GET_CHARACTER_DETAIL } from "@/graphql/queries";
import { CharactersResponse, CharacterDetailResponse } from "@/types/character";

export const fetchCharacters = async () => {
  const { data } = await client.query<CharactersResponse>({ query: GET_CHARACTERS });
  return data?.allPeople?.people ?? [];
};

export const fetchCharacterDetail = async (id: string) => {
  const { data } = await client.query<CharacterDetailResponse>({
    query: GET_CHARACTER_DETAIL,
    variables: { id },
  });
  return data?.person;
};

