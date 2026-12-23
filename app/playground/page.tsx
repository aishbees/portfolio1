import { Cards, Rows, essays, experiments, featured } from "../_components/projects";
export const metadata = { title: "All projects" };

export default function Playground() {
  return (
    <>
      <div className="opening">
        <p className="label">Projects and writing</p>
        <h1>
          All projects<em>.</em>
        </h1>
        <p>
          Case studies, experiments and essays about how people learn, find
          information and make sense of culture.
        </p>
      </div>
      <h2 className="mb-7">Projects</h2>
      <Cards items={[...featured, ...experiments]} />
      <h2 className="mt-24 mb-7" id="writing">
        Writing & research
      </h2>
      <Rows items={essays} />
    </>
  );
}
