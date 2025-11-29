export interface StoryPage {
  text: string;
  imagePrompt: string;
  imageUrl?: string; // Populated after image generation
}

export interface Story {
  title: string;
  pages: StoryPage[];
}

export interface StoryParams {
  childName: string;
  protagonist: string; // e.g., Lion, Meerkat, Warthog
  theme: string; // e.g., Bravery, Friendship
  setting: string; // e.g., Elephant Graveyard, Pride Rock
}

export enum AppState {
  INPUT,
  GENERATING_STORY,
  GENERATING_IMAGES,
  READING,
  ERROR
}