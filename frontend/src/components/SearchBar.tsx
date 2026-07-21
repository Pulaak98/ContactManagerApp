interface Props {
  search: string;
  setSearch: React.Dispatch<
    React.SetStateAction<string>
  >;

  openModal: () => void;
}

export default function SearchBar({
  search,
  setSearch,
  openModal,
}: Props) {
  return (
    <div className="mb-8 flex flex-col gap-4 md:flex-row">

      <input
        value={search}
        onChange={(e) =>
          setSearch(e.target.value)
        }
        placeholder="Search by first name..."
        className="flex-1 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-white outline-none focus:border-emerald-500"
      />

      <button
        onClick={openModal}
        className="rounded-xl bg-emerald-500 px-6 py-3 font-semibold text-black transition hover:bg-emerald-400"
      >
        + New Contact
      </button>
    </div>
  );
}