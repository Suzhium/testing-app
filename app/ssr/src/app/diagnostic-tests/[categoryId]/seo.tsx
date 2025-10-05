import HideVisually from "@/components/hide-visually";
import type { FC } from "react";

type SeoProps = {
  params: { categoryId: string };
};

const Seo: FC<SeoProps> = async ({ params }) => {
  const { categoryId } = await params;

  if (categoryId === "fertility") {
    return (
      <HideVisually>
        <h1>Understand Your Fertility with Clarity and Confidence</h1>
        <p>Diagnostics Testing for Fertility & Menopause</p>
        <p>
          Whether you're planning ahead, exploring treatment options, or trying to understand confusing symptoms, Zora Health's diagnostic tests give
          you real insights into your fertility, hormone levels, and overall health.
        </p>

        <h2>Trying to understand your fertility?</h2>
        <p>Get clarity on your hormone levels, cycle, and reproductive health</p>
        <p>
          Whether you're planning to conceive, considering egg freezing, or trying to understand your cycle, we help you choose the right tests — so
          you can make informed decisions and move forward with confidence.
        </p>

        <h2>Why it Matters</h2>
        <p>When you understand your body, you're better equipped to care for it.</p>
        <ul>
          <li>Get clarity on your reproductive health timeline</li>
          <li>Identify potential hormone imbalances early</li>
          <li>Know if it's time to freeze eggs, consider IVF, or explore menopause support</li>
          <li>Understand symptoms and take action for long-term health.</li>
        </ul>
      </HideVisually>
    );
  }

  if (categoryId === "menopause") {
    return (
      <HideVisually>
        <h1>Understand Perimenopause/ Menopause with Clarity and Confidence</h1>
        <p>Diagnostics Testing for Menopause, Hormonal & Metabolic Health</p>
        <p>
          Whether you're planning ahead, exploring treatment options, or trying to understand confusing symptoms, Zora Health's diagnostic tests give
          you real insights into your menopause, hormone levels, and overall health.
        </p>

        <h2>Suspect you're in perimenopause or menopause?</h2>
        <p>Get clarity on what's happening — and know exactly what to do next.</p>
        <p>
          Whether you're planning ahead, exploring treatment options, or trying to make sense of your symptoms, we help you choose the right tests —
          so you can take meaningful action and feel supported at every stage.
        </p>

        <h2>Why it Matters</h2>
        <p>When you understand your body, you're better equipped to care for it.</p>
        <ul>
          <li>Get clarity on your hormonal shifts during midlife</li>
          <li>Identify potential hormone imbalances early</li>
          <li>Know if it's time to explore treatment or lifestyle changes</li>
          <li>Track progress if you're already in a menopause care plan</li>
        </ul>
      </HideVisually>
    );
  }

  return null;
};

export default Seo;
