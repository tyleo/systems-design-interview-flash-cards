import React, { useState, useCallback } from "react";
import { Box, Text, useInput, useApp } from "ink";
import { loadCards, findCard, type Card } from "./cards.js";
import { formatMarkdown } from "./markdown.js";

interface State {
  card: Card | null;
  revealed: boolean;
  suggestions: string[] | null;
  cardNumber: number;
}

export function App({ cardName }: { cardName?: string }) {
  const { exit } = useApp();
  const [cards] = useState(() => loadCards());

  const [state, setState] = useState<State>(() => {
    if (cardName) {
      const result = findCard(cards, cardName);
      if (result.card) {
        return { card: result.card, revealed: false, suggestions: null, cardNumber: 1 };
      }
      return { card: null, revealed: false, suggestions: result.suggestions, cardNumber: 0 };
    }
    const idx = Math.floor(Math.random() * cards.length);
    return { card: cards[idx], revealed: false, suggestions: null, cardNumber: 1 };
  });

  const pickRandom = useCallback(() => {
    console.clear();
    const idx = Math.floor(Math.random() * cards.length);
    setState((s) => ({
      card: cards[idx],
      revealed: false,
      suggestions: null,
      cardNumber: s.cardNumber + 1,
    }));
  }, [cards]);

  useInput((input, key) => {
    if (input === "q") {
      exit();
      return;
    }
    if (state.suggestions) {
      exit();
      return;
    }
    if (key.return || input === " ") {
      if (state.revealed) {
        pickRandom();
      } else {
        console.clear();
        setState((s) => ({ ...s, revealed: true }));
      }
    }
  });

  if (state.suggestions) {
    return (
      <Box flexDirection="column" padding={1}>
        <Text color="red">Card not found: &quot;{cardName}&quot;</Text>
        <Text>{" "}</Text>
        <Text>Did you mean:</Text>
        {state.suggestions.map((s) => (
          <Text key={s}>  - {s}</Text>
        ))}
        <Text>{" "}</Text>
        <Text dimColor>Press any key to exit</Text>
      </Box>
    );
  }

  if (!state.card) {
    return <Text color="red">No cards found.</Text>;
  }

  return (
    <Box flexDirection="column" padding={1}>
      <Box borderStyle="round" borderColor="cyan" paddingX={2} paddingY={1}>
        <Text bold color="cyan">
          {state.card.title}
        </Text>
      </Box>

      {state.revealed ? (
        <Box marginTop={1} paddingX={1}>
          <Text>{formatMarkdown(state.card.body)}</Text>
        </Box>
      ) : (
        <Box marginTop={1}>
          <Text dimColor>Press Enter or Space to reveal...</Text>
        </Box>
      )}

      <Box marginTop={1}>
        <Text dimColor>
          Card #{state.cardNumber} of {cards.length} |{" "}
          Enter/Space: {state.revealed ? "next card" : "reveal"} | q: quit
        </Text>
      </Box>
    </Box>
  );
}
