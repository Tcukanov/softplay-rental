import type { Metadata } from "next";
import { PageTitle } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Rental Waiver & Play Rules – NYC & NJ Soft Play Rental",
  description:
    "Sign the waiver liability for NYC kids party equipment to ensure a safe soft play rental experience.",
  alternates: { canonical: "/waiver" },
};

const CO = "NYC KIDS PARTY ENTERTAINMENT INC";

const List = ({ items }: { items: string[] }) => (
  <ul>
    {items.map((i) => (
      <li key={i}>{i}</li>
    ))}
  </ul>
);

export default function Waiver() {
  return (
    <div className="container prose">
      <PageTitle>Rental Waiver &amp; Play Rules</PageTitle>
      <p><strong>{CO}</strong></p>
      <p><strong>WAIVER FOR ALL PLAY AREAS AND BOUNCERS</strong></p>
      <p>Please read carefully.</p>

      <h2>Release and Waiver of Liability</h2>
      <p>This is a legal document between the client (“the Renter”) and {CO}, which affects your legal rights, so please read carefully.</p>
      <p>The Renter desires to rent equipment from {CO} to be used by the Renter, their guests, invitees, or other individuals while in the Renter’s possession. The Renter understands that use of this soft play equipment may, by its nature, cause injury or harm.</p>
      <p>The Renter does hereby freely, voluntarily, and without duress execute this release under the following terms:</p>

      <h3>Waiver and Release</h3>
      <p>Renter understands and acknowledges that this release discharges {CO} and its affiliates from any liability or claim that the Renter may have with respect to any bodily injury, personal injury, illness, death, or property damage that may result from the use and possession of the equipment.</p>
      <p>Renter releases and forever discharges {CO}, its successors, assigns, employees, and affiliates from any and all liability, claims, and demands of any kind or nature, whether in law or equity, arising from use of the equipment.</p>

      <h3>Insurance</h3>
      <p>Renter understands that insurance for liability, health, medical, or disability coverage related to the rental of equipment is the sole responsibility of the Renter.</p>

      <h3>Indemnification</h3>
      <p>Renter agrees to indemnify and hold harmless {CO} from any liability resulting from use of the equipment by the Renter, guests, invitees, or any other individuals while in the Renter’s possession.</p>

      <h3>Governing Law</h3>
      <p>This agreement shall be governed by and interpreted in accordance with the laws of the State of New York. If any provision is found unenforceable, the remaining provisions shall continue in full force and effect.</p>
      <p>By signing below, I forfeit all rights to bring a suit against {CO} and its affiliates. I agree to follow all safety rules and will ask for clarification if needed.</p>

      <h2>Safety Procedures / Play Rules</h2>
      <p><strong>PLAY AT YOUR OWN RISK</strong></p>
      <List
        items={[
          "Children must be supervised by an adult (18+) at all times",
          "NO shoes, sneakers, high heels, flip flops, or sandals on mats",
          "(High heels will result in $100 per tile damage fee)",
          "NO face paint (do not book if face painter is present)",
          "NO food, drinks, candy, or gum in play area",
          "NO running",
          "NO diving or throwing balls out of ball pit",
          "DO NOT remove equipment from play area",
          "Avoid mixing large and small children",
          "NO pushing, wrestling, rough play",
          "Designed for children under 5 years old",
          "NO messy items (glitter, slime, confetti, paint, tattoos, etc.)",
          "Do not exceed recommended number of children",
          "Remove all sharp objects (jewelry, glasses, pens, etc.)",
          "DO NOT use if pregnant or with physical limitations",
        ]}
      />

      <h2>Renter Responsibilities</h2>
      <List
        items={[
          "I am responsible for enforcing all rules",
          "I accept full responsibility for all users of the equipment",
          `I agree to RELEASE, DEFEND, INDEMNIFY, and NOT SUE ${CO} for any injuries, damages, or expenses (including legal and medical fees)`,
        ]}
      />

      <h2>Payment &amp; Damage</h2>
      <List
        items={[
          "Deposit required to reserve date",
          "Full payment due on event day",
          "$100 cleaning fee if equipment is returned excessively dirty",
          "Full cost of repair/replacement for damaged or stolen items",
        ]}
      />

      <h2>Risk Acknowledgment</h2>
      <p>I acknowledge risks including (but not limited to): choking hazards, falls, injuries, or other accidents. I participate voluntarily and assume all risks.</p>
      <p>By submitting this form, I confirm I have read, understood, and agreed to all terms.</p>

      <h2>Bouncers</h2>
      <h3>Rental Agreement and Liability Waiver</h3>
      <p>The Renter is responsible for ensuring all safety precautions are followed.</p>
      <h3>Rules</h3>
      <List
        items={[
          "Age limit: 5 years old (no adults)",
          "No food, drinks, gum, or candy",
          "Remove shoes, glasses, jewelry",
          "No face paint, slime, confetti, or similar materials",
          "No smoking",
          "No BBQ or grills nearby",
          "No climbing or sitting on walls",
          "Adult supervision required at all times",
          "Do not overcrowd",
          "No pushing or rough behavior",
          "No pets or sharp objects",
          "Do not bounce on entrance step",
          "No use during inflation/deflation",
          "No flips or somersaults",
          "If blower stops: remove children immediately and check power",
          "Supervision required at all times",
          "No water use",
        ]}
      />

      <h2>Liability Disclaimer</h2>
      <List
        items={[
          "Equipment is received in good condition and must be returned the same",
          "Cleaning fees may apply",
          "Customer assumes all responsibility for injuries and damages",
          `${CO} may enter premises to retrieve equipment`,
          "Customer agrees to cover legal and collection costs",
          "Equipment cannot be moved, sublet, or relocated",
          "Customer responsible for up to full replacement cost",
        ]}
      />
    </div>
  );
}
