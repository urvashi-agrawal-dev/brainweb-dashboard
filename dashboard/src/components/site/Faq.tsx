import { FAQS } from "./faq-data";
import { Icon } from "./Icons";

export function Faq() {
  return (
    <div className="faq-list">
      {FAQS.map((item, index) => (
        <details key={item.q} className="faq-item" name="faq" open={index === 0}>
          <summary>
            <h3>{item.q}</h3>
            <Icon name="plus" size={18} className="faq-icon" />
          </summary>
          <p>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
