import { OffscreenCanvas } from "starhermit:canvas";
import * as draw from "starhermit:draw";
import { afterRender } from "starhermit:engine";
import * as ui from "starhermit:ui";
import { WORDS_BY_PLAYER, dealChoices, pickChoice } from "./game.ts";
import { T } from "./i18n.ts";
import { localizedStyle } from "./l10n/font.ts";

const prompts: readonly string[] = WORDS_BY_PLAYER.flat();
const palette = [
  { name: () => T("Black"), ink: "#202734" },
  { name: () => T("Red"), ink: "#b52638" },
  { name: () => T("Blue"), ink: "#225ebc" },
  { name: () => T("Green"), ink: "#157348" },
] as const;
const paper = new OffscreenCanvas(512, 384);
const brush = paper.getContext("2d")!;
brush.lineCap = "round";
brush.lineWidth = 6;

type Point = { x: number; y: number };
type Stroke = { ink: string; points: Point[] };
const strokes: Stroke[] = [];
let active: Stroke | undefined;
let wasHeld = false;
let color: string = palette[0].ink;
// "Pick your prompt": each deal offers a few prompts; drawing starts once one is chosen.
let deal = 0;
let picked: string | null = null;

export function finishStroke(): void {
  active = undefined;
  wasHeld = false;
}

function dab(ink: string, point: Point, previous?: Point): void {
  brush.beginPath();
  if (previous) {
    brush.strokeStyle = ink;
    brush.moveTo(previous.x, previous.y);
    brush.lineTo(point.x, point.y);
    brush.stroke();
  } else {
    brush.fillStyle = ink;
    brush.arc(point.x, point.y, brush.lineWidth / 2, 0, 2 * Math.PI);
    brush.fill();
  }
}

function undo(): void {
  active = undefined;
  strokes.pop();
  brush.clearRect(0, 0, paper.width, paper.height);
  for (const stroke of strokes) {
    stroke.points.forEach((point, i) => dab(stroke.ink, point, stroke.points[i - 1]));
  }
}

function advance(): void {
  finishStroke();
  deal = (deal + 1) % prompts.length;
  picked = null;
  strokes.length = 0;
  brush.clearRect(0, 0, paper.width, paper.height);
}

function track(region: ui.WidgetResult): void {
  const pointer = region.pointer;
  if (picked === null || !pointer || !(pointer.buttons & 1)) {
    finishStroke();
    return;
  }
  const first = !wasHeld;
  wasHeld = true;
  const point = {
    x: Math.round(Math.max(0, Math.min(1, pointer.x / region.width)) * paper.width),
    y: Math.round(Math.max(0, Math.min(1, pointer.y / region.height)) * paper.height),
  };
  if (first && pointer.inside && region.pressed && strokes.length < 128) {
    active = { ink: color, points: [] };
    strokes.push(active);
  }
  if (!active) return;
  const previous = active.points.at(-1);
  if (previous?.x === point.x && previous.y === point.y) return;
  if (active.points.length >= 1024) return;
  active.points.push(point);
  dab(active.ink, point, previous);
}

export function drawPractice(layout: { lw: number; lh: number; land: boolean }, back: () => void): void {
  const width = Math.min(660, layout.lw - 24);
  const paperHeight = Math.max(88, Math.min(384, Math.floor((layout.lh - 180) / (layout.land ? 1 : 1.1)), width * 0.75));
  const paperWidth = paperHeight * paper.width / paper.height;
  ui.place("drawing-screen", { anchor: "top", y: 10 }, () => {
    ui.scrollArea("drawing-scroll", { width, height: layout.lh - 20 }, () => {
      ui.column("drawing-controls", () => {
        const textStyle = [localizedStyle("panel-text"), { text: { size: layout.land ? 22 : 30 } }] as const;
        if (picked === null) {
          ui.id("drawing-choose").style(localizedStyle("panel-label")).label(T("Prompt"));
          const choices = dealChoices(deal, prompts);
          ui.row("drawing-choices", () => {
            for (const [index, word] of choices.entries()) {
              if (ui.id(`drawing-choice-${index}`).style(localizedStyle("btn-small")).button(T(word))) {
                afterRender(() => { picked = pickChoice(choices, index); });
              }
            }
          }, { width: width - 10, wrap: true, gap: 6, justify: "center", align: "center" });
        } else {
          ui.id("drawing-prompt").style(...textStyle).paragraph(T(picked), width - 20);
        }
        ui.row("drawing-colors", () => {
          for (const [index, swatch] of palette.entries()) {
            const selected = color === swatch.ink;
            if (ui.id(`drawing-color-${index}`).widget(swatch.name(), {
              role: "radio", checked: selected, size: { width: 46, height: 42 },
              draw: (r, state) => {
                const x = r.x + r.width / 2, y = r.y + r.height / 2;
                draw.circle(x, y, 15 * state.scale, "#fffdf5");
                draw.circle(x, y, 11 * state.scale, swatch.ink);
                if (selected) draw.strokeCircle(x, y, 18 * state.scale, "#f7c948", 2 * state.scale);
              },
            }).activated) color = swatch.ink;
          }
        }, { spacing: 6, align: "center" });
        const region = ui.id("drawing-paper").widget(T("Drawing pad"), {
          role: "region",
          size: { width: paperWidth, height: paperHeight },
          draw: (r) => {
            draw.rect(r.x, r.y, r.width, r.height, "#fffdf5");
            draw.image(paper, r.x, r.y, r.width, r.height);
          },
        });
        track(region);
        ui.row("drawing-actions", () => {
          const style = localizedStyle("btn-small");
          if (ui.id("drawing-undo").style(style).button(T("Undo"), { disabled: picked === null || strokes.length === 0 })) afterRender(undo);
          if (ui.id("drawing-next").style(style).button(T("Next prompt"))) afterRender(advance);
          if (ui.id("drawing-back").style(style).button(T("Back to title"))) afterRender(back);
        }, { width: width - 10, wrap: true, gap: 6, justify: "center", align: "center" });
      }, { width, spacing: 6, align: "center" });
    });
  });
}
