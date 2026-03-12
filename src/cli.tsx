import React from "react";
import { render } from "ink";
import { App } from "./app.js";

const args = process.argv.slice(2);
const cardName = args.length > 0 ? args.join(" ") : undefined;

render(<App cardName={cardName} />);
