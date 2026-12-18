import { lazyInline } from "@/shared/ui/lazyWithSpinner";

const loadStep = () => import("@/features/taste-input/MyTasteStep");
export const ChapterMyTaste = lazyInline(() => loadStep().then(step => step.ChapterMyTaste));
export const BtnSubmitMyTaste = lazyInline(() => loadStep().then(step => step.BtnSubmitMyTaste));
