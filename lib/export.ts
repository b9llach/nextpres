import { toPng } from "html-to-image";
import PptxGenJS from "pptxgenjs";
import type { AspectRatio } from "./store";

const DIMENSIONS: Record<AspectRatio, { width: number; height: number }> = {
  "16:9": { width: 1920, height: 1080 },
  "4:3": { width: 1024, height: 768 },
};

export async function exportSlideAsPng(
  element: HTMLElement,
  aspectRatio: AspectRatio
): Promise<string> {
  const { width, height } = DIMENSIONS[aspectRatio];
  return toPng(element, {
    width,
    height,
    pixelRatio: 2,
    cacheBust: true,
  });
}

export async function downloadSlideAsPng(
  element: HTMLElement,
  filename: string,
  aspectRatio: AspectRatio
): Promise<void> {
  const dataUrl = await exportSlideAsPng(element, aspectRatio);
  const link = document.createElement("a");
  link.download = `${filename}.png`;
  link.href = dataUrl;
  link.click();
}

export async function exportAllSlidesAsPng(
  elements: HTMLElement[],
  presentationTitle: string,
  aspectRatio: AspectRatio
): Promise<void> {
  for (let i = 0; i < elements.length; i++) {
    const dataUrl = await exportSlideAsPng(elements[i], aspectRatio);
    const link = document.createElement("a");
    link.download = `${presentationTitle}-slide-${i + 1}.png`;
    link.href = dataUrl;
    link.click();
    // Small delay between downloads
    await new Promise((r) => setTimeout(r, 200));
  }
}

export async function exportAsPptx(
  elements: HTMLElement[],
  presentationTitle: string,
  aspectRatio: AspectRatio
): Promise<void> {
  const pptx = new PptxGenJS();
  const { width, height } = DIMENSIONS[aspectRatio];

  pptx.defineLayout({
    name: "CUSTOM",
    width: width / 96,
    height: height / 96,
  });
  pptx.layout = "CUSTOM";
  pptx.title = presentationTitle;

  for (const element of elements) {
    const dataUrl = await exportSlideAsPng(element, aspectRatio);
    const slide = pptx.addSlide();
    slide.addImage({
      data: dataUrl,
      x: 0,
      y: 0,
      w: "100%",
      h: "100%",
    });
  }

  await pptx.writeFile({ fileName: `${presentationTitle}.pptx` });
}
