import type { PlatformCardProps } from "@home/home.types";
import { cn } from "@utils/cn";
import {
  Bookmark,
  Heart,
  MessageCircle,
  MoreHorizontal,
  Repeat2,
  Send,
  ThumbsUp,
} from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

const Avatar = ({ accent }: { accent: string }) => (
  <div
    className="h-7 w-7 shrink-0 rounded-full"
    style={{
      background: `radial-gradient(circle at 30% 30%, ${accent}, #111)`,
    }}
  />
);

const CardHeader = ({
  accent,
  name,
  sub,
  trailing,
  className,
}: {
  accent: string;
  name: string;
  sub: string;
  trailing: ReactNode;
  className?: string;
}) => (
  <div className={cn("flex items-center gap-2", className)}>
    <Avatar accent={accent} />
    <div className="flex min-w-0 flex-col leading-tight">
      <span className="truncate font-bold text-[11px]">{name}</span>
      <span className="truncate text-[9px] text-muted-foreground">{sub}</span>
    </div>
    {trailing}
  </div>
);

const Frame = ({
  template,
  label,
  aspect,
}: {
  template: string;
  label: string;
  aspect: "square" | "video";
}) => (
  <div
    className={`relative w-full overflow-hidden rounded-lg border-2 border-foreground bg-[#111] ${aspect === "square" ? "aspect-square" : "aspect-video"}`}
  >
    <Image
      src={`/images/templates/${template}/${template}.png`}
      alt={label}
      fill
      quality={95}
      sizes="(max-width: 640px) 90vw, (max-width: 1024px) 33vw, 25vw"
      className="object-cover"
    />
  </div>
);

const InstagramCard = ({ label, tag, template, accent }: PlatformCardProps) => (
  <div className="flex flex-col gap-1.5 bg-white p-2.5 text-foreground">
    <CardHeader
      accent={accent}
      name="girraffic.studio"
      sub="Sponsored"
      trailing={
        <MoreHorizontal className="ml-auto h-4 w-4 shrink-0 text-muted-foreground" />
      }
    />

    <Frame template={template} label={label} aspect="square" />

    <div className="flex items-center gap-2.5 pt-0.5">
      <Heart className="h-4.5 w-4.5" />
      <MessageCircle className="h-4.5 w-4.5" />
      <Send className="h-4.5 w-4.5" />
      <Bookmark className="ml-auto h-4.5 w-4.5" />
    </div>

    <div className="flex flex-col">
      <span className="font-semibold text-[11px]">1,204 likes</span>
      <p className="line-clamp-1 text-[11px]">
        <span className="font-bold">girraffic.studio</span>{" "}
        <span className="text-muted-foreground">{tag} template</span>
      </p>
    </div>
  </div>
);

const TwitterCard = ({ label, template, accent }: PlatformCardProps) => (
  <div className="flex flex-col gap-1.5 bg-white p-2.5 text-foreground">
    <CardHeader
      accent={accent}
      name="Girraffic"
      sub="@girraffic · 2h"
      trailing={<span className="ml-auto font-bold text-sm">𝕏</span>}
    />

    <p className="line-clamp-2 text-[11px] leading-snug">{label} ✨</p>

    <Frame template={template} label={label} aspect="video" />

    <div className="flex items-center justify-between pt-0.5 text-[9px] text-muted-foreground">
      <span className="flex items-center gap-0.5">
        <MessageCircle className="h-3.5 w-3.5" /> 24
      </span>
      <span className="flex items-center gap-0.5">
        <Repeat2 className="h-3.5 w-3.5" /> 112
      </span>
      <span className="flex items-center gap-0.5">
        <Heart className="h-3.5 w-3.5" /> 1.2k
      </span>
      <Send className="h-3.5 w-3.5" />
    </div>
  </div>
);

const LinkedInCard = ({ label, template, accent }: PlatformCardProps) => (
  <div className="flex flex-col gap-1.5 bg-white p-2.5 text-foreground">
    <CardHeader
      accent={accent}
      name="Girraffic"
      sub="Design Platform · 2h"
      trailing={
        <span className="ml-auto shrink-0 font-semibold text-[10px] text-sky-700">
          + Follow
        </span>
      }
    />

    <p className="line-clamp-2 text-[11px] leading-snug">{label} 🚀</p>

    <Frame template={template} label={label} aspect="video" />

    <div className="flex items-center justify-around pt-0.5 text-[10px] text-muted-foreground">
      <span className="flex items-center gap-0.5">
        <ThumbsUp className="h-3.5 w-3.5" /> Like
      </span>
      <span className="flex items-center gap-0.5">
        <MessageCircle className="h-3.5 w-3.5" /> Comment
      </span>
      <span className="flex items-center gap-0.5">
        <Repeat2 className="h-3.5 w-3.5" /> Repost
      </span>
    </div>
  </div>
);

const EmailCard = ({ label, template, accent }: PlatformCardProps) => (
  <div className="flex flex-col gap-1.5 bg-white p-2.5 text-foreground">
    <CardHeader
      accent={accent}
      name="Girraffic"
      sub="hello@girraffic.com"
      className="border-foreground/15 border-b pb-1.5"
      trailing={
        <span className="ml-auto shrink-0 text-[9px] text-muted-foreground">
          9:41 AM
        </span>
      }
    />

    <p className="line-clamp-1 font-bold text-[11px]">{label}</p>

    <Frame template={template} label={label} aspect="video" />

    <div className="flex items-center justify-between px-1 pt-0.5">
      <span className="text-[9px] text-muted-foreground">Read More</span>
      <span className="text-[9px] text-muted-foreground">Unsubscribe</span>
    </div>
  </div>
);

const PlatformCard = (props: PlatformCardProps) => {
  switch (props.platform) {
    case "LinkedIn":
      return <LinkedInCard {...props} />;
    case "Twitter":
      return <TwitterCard {...props} />;
    case "Email":
      return <EmailCard {...props} />;
    default:
      return <InstagramCard {...props} />;
  }
};

export { PlatformCard };
