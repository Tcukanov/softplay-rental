import Image from "next/image";
import Link from "next/link";
import { bookHref, type Service } from "@/lib/booking";

export function PackageCard({
  name,
  image,
  price,
  prices,
  subtitle,
  intro = "Includes:",
  lines,
  note,
  cta = "Check availability",
  service,
}: {
  name: string;
  image?: string;
  price?: string;
  prices?: string[];
  subtitle?: string;
  intro?: string | null;
  lines: string[];
  note?: string;
  cta?: string;
  service?: Service;
}) {
  return (
    <article className="card">
      {image && (
        <div className="card-img">
          <Image src={image} alt={name} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" />
        </div>
      )}
      <div className="card-body">
        <h2>{name}</h2>
        {price && <p className="price">{price}</p>}
        {prices?.map((p) => (
          <p className="price" key={p}>{p}</p>
        ))}
        {subtitle && <p className="subtitle">{subtitle}</p>}
        {intro && <p className="includes">{intro}</p>}
        <ul>
          {lines.map((l, i) => (
            <li key={i}>{l}</li>
          ))}
        </ul>
        {note && <p className="note">{note}</p>}
        <Link href={bookHref(service, name)} className="btn">{cta}</Link>
      </div>
    </article>
  );
}

export function PageTitle({ children }: { children: React.ReactNode }) {
  return <h1 className="page-title">{children}</h1>;
}
