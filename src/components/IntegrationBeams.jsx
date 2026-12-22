import { INTEGRATIONS } from "../data/site.js";
import { assetUrl } from "../utils/assets.js";
import { StatusBadge } from "./Buttons.jsx";

export function IntegrationBeams() {
  const left = INTEGRATIONS.slice(0, 4);
  const right = INTEGRATIONS.slice(4);
  const yPos = (idx) => 12.5 + idx * 25;

  return (
    <div className="beams">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        {[0, 1, 2, 3].map((idx) => (
          <g key={idx}>
            <path d={`M30 ${yPos(idx)}C42 ${yPos(idx)} 40 50 50 50`} />
            <path
              d={`M30 ${yPos(idx)}C42 ${yPos(idx)} 40 50 50 50`}
              className="go"
              style={{ animationDelay: `${-idx * 0.7}s` }}
            />
            <path d={`M70 ${yPos(idx)}C58 ${yPos(idx)} 60 50 50 50`} />
            <path
              d={`M70 ${yPos(idx)}C58 ${yPos(idx)} 60 50 50 50`}
              className="go back"
              style={{ animationDelay: `${-idx * 0.5}s` }}
            />
          </g>
        ))}
      </svg>

      <ul>
        {left.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            <StatusBadge s={item.status} />
          </li>
        ))}
      </ul>

      <div className="beam-core">
        <img
          src={assetUrl("/images/ria-logo.webp")}
          width={640}
          height={413}
          alt="RIA"
          loading="lazy"
        />
      </div>

      <ul>
        {right.map((item) => (
          <li key={item.name}>
            <strong>{item.name}</strong>
            <StatusBadge s={item.status} />
          </li>
        ))}
      </ul>
    </div>
  );
}
