import React from "react";
import { Suspense } from "react";
import LoadingPage from "@/app/loading";
import Link from "next/link";
import Repo from "@/app/components/Repo";
import RepoDirs from "@/app/components/RepoDirs";

const RepoPage = ({ params: { name } }) => {
  return (
    <div className="card">
      <Link href="/code/repos" className="btn btn-back">
        Back
      </Link>
      <Suspense fallback={<LoadingPage />}>
        <Repo name={name} />
      </Suspense>
      <Suspense fallback={<LoadingPage />}>
        <RepoDirs name={name} />
      </Suspense>
    </div>
  );
};

export default RepoPage;
