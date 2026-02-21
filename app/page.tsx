import { ComponentExample } from "@/components/component-example";
import { connect } from "@/config/dbConfig";

connect();

export default function Page() {
  return <ComponentExample />;
}
