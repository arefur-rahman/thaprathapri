import { DigitMap, TranslationInput } from "@/types/types";

export function convertEn2Bn(input: TranslationInput) {
    const enToBnMap: DigitMap = {
        "0": "০",
        "1": "১",
        "2": "২",
        "3": "৩",
        "4": "৪",
        "5": "৫",
        "6": "৬",
        "7": "৭",
        "8": "৮",
        "9": "৯",
    };
    return input.toString().replace(/\d/g, (digit) => enToBnMap[digit]);
}
