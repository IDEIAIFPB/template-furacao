"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { categoryLabel, UNIT_OPTIONS } from "@/lib/materials";
import type { Material } from "@/lib/materials";

export function MaterialsList() {
  const [items, setItems] = useState<Material[]>([]);
  const [search, setSearch] = useState("");
  const [draftSearch, setDraftSearch] = useState("");
  const [category, setCategory] = useState("");
  const [expiration, setExpiration] = useState("");
  const [sort, setSort] = useState<"name" | "balance">("name");
  const [direction, setDirection] = useState<"asc" | "desc">("asc");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [total, setTotal] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const params = new URLSearchParams({
      page: String(page),
      sort,
      direction,
    });
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (expiration && category === "PERISHABLE") params.set("expiration", expiration);

    window.history.replaceState(null, "", `/materiais?${params.toString()}`);
    setIsLoading(true);
    setError(null);

    fetch(`/api/materials?${params.toString()}`)
      .then(async (response) => {
        const body = await response.json();
        if (!response.ok) throw new Error(body.error ?? "Não foi possível carregar os materiais.");
        return body;
      })
      .then((body) => {
        setItems(body.items);
        setTotalPages(body.totalPages);
        setTotal(body.total);
      })
      .catch((requestError: Error) => setError(requestError.message))
      .finally(() => setIsLoading(false));
  }, [category, direction, expiration, page, search, sort]);

  function submitSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPage(1);
    setSearch(draftSearch.trim());
  }

  function changeCategory(value: string) {
    setPage(1);
    setCategory(value);
    if (value !== "PERISHABLE") setExpiration("");
  }

  function changeSort(value: "name" | "balance") {
    setPage(1);
    setSort(value);
  }

  return (
    <>
      <div className="materials-toolbar">
        <form className="search-form" onSubmit={submitSearch}>
          <label htmlFor="material-search">Buscar material</label>
          <div className="search-row">
            <input id="material-search" value={draftSearch} onChange={(event) => setDraftSearch(event.target.value)} placeholder="Nome ou parte do nome" />
            <button className="button-secondary" type="submit">Buscar</button>
          </div>
        </form>
        <Link className="button-primary" href="/materiais/novo">Novo material</Link>
      </div>

      <div className="filters-row" aria-label="Filtros da lista">
        <label className="compact-field" htmlFor="material-category">Categoria
          <select id="material-category" value={category} onChange={(event) => changeCategory(event.target.value)}>
            <option value="">Todas</option>
            <option value="PERISHABLE">Perecível</option>
            <option value="IT_COMPONENT">Componente de TI</option>
            <option value="COMMON_USE">Uso comum</option>
            <option value="CLEANING">Limpeza</option>
            <option value="TOOL">Ferramenta</option>
          </select>
        </label>
        {category === "PERISHABLE" ? (
          <label className="compact-field" htmlFor="material-expiration">Validade
            <select id="material-expiration" value={expiration} onChange={(event) => { setExpiration(event.target.value); setPage(1); }}>
              <option value="">Todas</option>
              <option value="expired">Vencidos</option>
              <option value="not-expired">Não vencidos</option>
            </select>
          </label>
        ) : null}
        <label className="compact-field" htmlFor="material-sort">Ordenar por
          <select id="material-sort" value={sort} onChange={(event) => changeSort(event.target.value as "name" | "balance")}>
            <option value="name">Nome</option>
            <option value="balance">Saldo</option>
          </select>
        </label>
        <label className="compact-field" htmlFor="material-direction">Direção
          <select id="material-direction" value={direction} onChange={(event) => { setDirection(event.target.value as "asc" | "desc"); setPage(1); }}>
            <option value="asc">Crescente</option>
            <option value="desc">Decrescente</option>
          </select>
        </label>
      </div>

      <div className="list-summary">{total} {total === 1 ? "material" : "materiais"}</div>
      {error ? <p className="form-error" role="alert">{error}</p> : null}
      {isLoading ? <p className="loading-state">Carregando materiais...</p> : null}
      {!isLoading && !error && items.length === 0 ? (
        <div className="empty-state">
          <p className="eyebrow">CATÁLOGO VAZIO</p>
          <h2>Nenhum material encontrado</h2>
          <p>Cadastre o primeiro material ou ajuste os filtros da consulta.</p>
        </div>
      ) : null}
      {!isLoading && !error && items.length > 0 ? (
        <div className="materials-table-wrap">
          <table className="materials-table">
            <thead><tr><th>Código</th><th>Material</th><th>Categoria</th><th>Unidade</th><th>Local</th><th>Saldo</th><th><span className="sr-only">Ações</span></th></tr></thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="code-cell">{item.code}</td>
                  <td><Link className="material-link" href={`/materiais/${item.id}`}>{item.name}</Link></td>
                  <td>{categoryLabel(item.category)}</td>
                  <td>{UNIT_OPTIONS.find((option) => option.value === item.unit)?.label ?? item.unit}</td>
                  <td>{item.storageLocation}</td>
                  <td><span className={item.minimumStock !== null && item.balance < item.minimumStock ? "stock-low" : ""}>{item.balance}</span></td>
                  <td><Link className="table-action" href={`/materiais/${item.id}`}>Abrir</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
      {totalPages > 1 ? (
        <nav className="pagination" aria-label="Paginação de materiais">
          <button className="button-secondary" type="button" disabled={page <= 1} onClick={() => setPage((current) => current - 1)}>Anterior</button>
          <span>Página {page} de {totalPages}</span>
          <button className="button-secondary" type="button" disabled={page >= totalPages} onClick={() => setPage((current) => current + 1)}>Próxima</button>
        </nav>
      ) : null}
    </>
  );
}
