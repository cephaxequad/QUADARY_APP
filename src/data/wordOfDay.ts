// src/data/wordOfDay.ts

export interface WordData {
    id: string;
    word: string;
    definition: string;
    partOfSpeech: string;
    example: string;
  }
  
  export const wordOfDay: WordData[] = [
    {
      id: "1",
      word: "Ephemeral",
      definition: "Lasting for a very short time.",
      partOfSpeech: "Adjective",
      example: "The beauty of the sunset was ephemeral, fading within minutes."
    },
    {
      id: "2",
      word: "Serendipity",
      definition: "The occurrence of events by chance in a happy or beneficial way.",
      partOfSpeech: "Noun",
      example: "Finding my old diary in the attic was pure serendipity."
    },
    {
      id: "3",
      word: "Eloquent",
      definition: "Fluent or persuasive in speaking or writing.",
      partOfSpeech: "Adjective",
      example: "She gave an eloquent speech that moved the entire audience."
    },
    {
      id: "4",
      word: "Resilient",
      definition: "Able to withstand or recover quickly from difficult conditions.",
      partOfSpeech: "Adjective",
      example: "Children are often far more resilient than we give them credit for."
    },
    {
      id: "5",
      word: "Luminous",
      definition: "Full of or shedding light; bright or shining.",
      partOfSpeech: "Adjective",
      example: "The moon cast a luminous glow over the quiet lake."
    }
  ];
  
  /**
   * Helper function to get a word based on the current date
   * so that the "Word of the Day" changes consistently.
   */
  export const getWordForToday = (): WordData => {
    const dayIndex = new Date().getDate() % wordOfDay.length;
    return wordOfDay[dayIndex];
  };