import { useRef, useState, type MouseEvent } from "react";
import { ArrowRight, Check, Minus, Plus, X } from "lucide-react";
import type { ServiceGroup } from "../data/services";

const whatsappNumber = "5511998110574";
const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  maximumFractionDigits: 0,
});

interface ServiceShopProps {
  groups: ServiceGroup[];
}

function dateForInput(value: string): string {
  if (!value) return "";

  const [year, month, day] = value.split("-").map(Number);
  return new Intl.DateTimeFormat("pt-BR").format(new Date(year, month - 1, day));
}

function localDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function ServiceShop({ groups }: ServiceShopProps) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const reviewButton = useRef<HTMLButtonElement>(null);

  const selected = groups.flatMap((group) =>
    group.services.flatMap((service) => {
      const quantity = quantities[service.id] ?? 0;
      return quantity ? [{ ...service, quantity }] : [];
    }),
  );
  const count = selected.reduce((total, service) => total + service.quantity, 0);
  const minimum = selected.reduce((total, service) => total + service.min * service.quantity, 0);
  const maximum = selected.reduce((total, service) => total + service.max * service.quantity, 0);

  function toggleService(serviceId: string) {
    setQuantities((current) => {
      const next = { ...current };
      if (next[serviceId]) delete next[serviceId];
      else next[serviceId] = 1;
      return next;
    });
  }

  function changeQuantity(serviceId: string, amount: number) {
    setQuantities((current) => {
      const nextQuantity = (current[serviceId] ?? 0) + amount;
      if (nextQuantity <= 0) {
        const next = { ...current };
        delete next[serviceId];
        return next;
      }
      return { ...current, [serviceId]: nextQuantity };
    });
  }

  function openReview() {
    setError("");
    dialog.current?.showModal();
  }

  function closeReview() {
    dialog.current?.close();
    requestAnimationFrame(() => reviewButton.current?.focus());
  }

  function sendRequest(event: MouseEvent<HTMLAnchorElement>) {
    if (selected.length === 0) {
      event.preventDefault();
      setError("Adicione um serviço ao pedido antes de continuar.");
      return;
    }

    const today = localDateString(new Date());
    if (date && date < today) {
      event.preventDefault();
      setError("Escolha uma data igual ou posterior a hoje.");
      return;
    }

    setError("");
  }

  const message = [
    "Olá! Gostaria de solicitar um horário na Clínica Yas.",
    name.trim() ? `Nome: ${name.trim()}` : "",
    "Serviços de interesse:",
    ...selected.map(
      (service) =>
        `• ${service.quantity > 1 ? `${service.quantity} × ` : ""}${service.name}${service.unit ? ` (${service.unit})` : ""}: ${currency.format(service.min * service.quantity)} a ${currency.format(service.max * service.quantity)} (estimativa)`,
    ),
    `Estimativa dos serviços: ${currency.format(minimum)} a ${currency.format(maximum)}.`,
    date || time ? `Data/horário desejado: ${[dateForInput(date), time.trim()].filter(Boolean).join(" · ")}.` : "",
    "Sei que os valores podem variar e que o horário só será confirmado pela clínica.",
  ]
    .filter(Boolean)
    .join("\n");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  return (
    <>
      <div className="service-groups">
        {groups.map((group, index) => (
          <section className="service-group" key={group.title} aria-labelledby={`service-group-${index}`}>
            <div className="service-group-heading">
              <h3 id={`service-group-${index}`}>{group.title}</h3>
              <p>{group.description}</p>
            </div>
            <div className="service-grid">
              {group.services.map((service) => {
                const isSelected = Boolean(quantities[service.id]);

                return (
                  <article className="service-row" key={service.id}>
                    <div>
                      <h4 className="service-name">{service.name}</h4>
                      {service.unit && <span className="service-unit">{service.unit}</span>}
                    </div>
                    <div className="service-price">
                      <span className="price-label">
                        {currency.format(service.min)} a {currency.format(service.max)}
                        <span>valor estimado</span>
                      </span>
                      <button
                        aria-label={`${isSelected ? "Remover" : "Adicionar"} ${service.name} ${isSelected ? "do" : "ao"} pedido`}
                        aria-pressed={isSelected}
                        className="service-add"
                        onClick={() => toggleService(service.id)}
                        type="button"
                      >
                        {isSelected
                          ? <Check aria-hidden="true" size={17} strokeWidth={1.8} />
                          : <Plus aria-hidden="true" size={17} strokeWidth={1.8} />}
                        <span>{isSelected ? "Adicionado" : "Adicionar"}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <p className="price-note">
        As faixas são estimativas. O valor e o tratamento indicado podem variar após avaliação profissional.
        O pedido pelo site não confirma um serviço ou horário.
      </p>

      {count > 0 && (
        <aside className="order-bar" aria-label="Resumo do pedido">
          <p className="order-summary" role="status" aria-live="polite">
            <span className="order-count">{count}</span>
            <span>{count === 1 ? "item no pedido" : "itens no pedido"}</span>
          </p>
          <p className="order-estimate" aria-live="polite">
            <span>Estimativa</span>
            <strong>{currency.format(minimum)} a {currency.format(maximum)}</strong>
          </p>
          <button className="button button-dark" onClick={openReview} ref={reviewButton} type="button">
            Revisar pedido <ArrowRight aria-hidden="true" size={17} />
          </button>
        </aside>
      )}

      <dialog
        aria-labelledby="order-title"
        className="order-dialog"
        onClose={() => setError("")}
        ref={dialog}
      >
        <div className="order-dialog-inner">
          <header className="dialog-heading">
            <div>
              <p className="eyebrow">Antes de enviar</p>
              <h2 id="order-title">Revise seu pedido.</h2>
            </div>
            <button aria-label="Fechar resumo" className="dialog-close" onClick={closeReview} type="button">
              <X aria-hidden="true" size={19} />
            </button>
          </header>

          <ul aria-label="Serviços selecionados" className="order-list">
            {selected.map((service) => (
              <li className="order-item" key={service.id}>
                <span className="order-item-label">
                  {service.name}
                  {service.unit && <small>{service.unit}</small>}
                </span>
                <span className="quantity-control" role="group" aria-label={`Quantidade de ${service.name}: ${service.quantity}`}>
                  <button
                    aria-label={`Diminuir quantidade de ${service.name}`}
                    disabled={service.quantity === 1}
                    onClick={() => changeQuantity(service.id, -1)}
                    type="button"
                  >
                    <Minus aria-hidden="true" size={15} />
                  </button>
                  <span aria-live="polite">{service.quantity}</span>
                  <button
                    aria-label={`Aumentar quantidade de ${service.name}`}
                    onClick={() => changeQuantity(service.id, 1)}
                    type="button"
                  >
                    <Plus aria-hidden="true" size={15} />
                  </button>
                </span>
                <button
                  aria-label={`Remover ${service.name} do pedido`}
                  className="remove-item"
                  onClick={() => changeQuantity(service.id, -service.quantity)}
                  type="button"
                >
                  Remover
                </button>
              </li>
            ))}
          </ul>

          <div aria-live="polite" className="order-total">
            <span>Estimativa total</span>
            <strong>{currency.format(minimum)} a {currency.format(maximum)}</strong>
          </div>
          <p className="order-warning">
            Faixa estimada, sujeita à avaliação. Este pedido não reserva nem confirma um horário.
          </p>

          <div className="request-form">
            <div className="form-fields">
              <div className="form-field form-field--wide">
                <label htmlFor="customer-name">Como podemos chamar você? <span>(opcional)</span></label>
                <input
                  autoComplete="given-name"
                  id="customer-name"
                  maxLength={60}
                  onChange={(event) => setName(event.target.value)}
                  value={name}
                />
              </div>
              <div className="form-field">
                <label htmlFor="preferred-date">Data desejada <span>(opcional)</span></label>
                <input
                  id="preferred-date"
                  min={localDateString(new Date())}
                  onChange={(event) => setDate(event.target.value)}
                  type="date"
                  value={date}
                />
              </div>
              <div className="form-field">
                <label htmlFor="preferred-time">Período ou horário <span>(opcional)</span></label>
                <input
                  autoComplete="off"
                  id="preferred-time"
                  maxLength={40}
                  onChange={(event) => setTime(event.target.value)}
                  placeholder="Ex.: manhã"
                  value={time}
                />
              </div>
            </div>
            <p className="form-hint">A disponibilidade será confirmada pela clínica no WhatsApp.</p>
            {error && <p className="form-error" role="alert">{error}</p>}
            <a
              className="button button-yellow submit-request"
              href={whatsappUrl}
              onClick={sendRequest}
              rel="noopener noreferrer"
              target="_blank"
            >
              Enviar pedido pelo WhatsApp <ArrowRight aria-hidden="true" size={17} />
            </a>
            <p className="privacy-note">
              Os dados só entram na mensagem aberta no WhatsApp. Esta página não envia nem armazena as informações.
            </p>
          </div>
        </div>
      </dialog>
    </>
  );
}
