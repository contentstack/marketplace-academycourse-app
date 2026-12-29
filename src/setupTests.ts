import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// react-router 7 needs these, which the jsdom used by Jest lacks; browsers have them
Object.assign(global, { TextDecoder, TextEncoder });
