"use client"
import Header from '@/src/layout/Header';
import Footer from '@/src/layout/Footer';
import {COMPANY_QUERY} from '@/src/graphql/company'
import { useQuery } from "@apollo/client/react";
import { useParams } from "next/navigation";
import { PageSkeleton } from '@/src/components/Skeletons';
import DynamicZone from '@/src/components/dynamic-zone/company';

export default function Features() {
   const params = useParams();

  const id = params.id;
  const { data, loading, error } = useQuery(COMPANY_QUERY,{
     variables: {
      slug: id,
    },
  });

  if (loading) return <PageSkeleton/>;
  if (error) return <p>Error</p>;
  // console.log(data?.home.content[0].)
  // console.log(data,"teammm")
  // console.log(data?.industries[0],"data?.features[0]")
  // return null
  if(data?.companies.length == 0) return <h1>{id} companies not found</h1>

  if(!data?.companies[0]) return <PageSkeleton/>

  return (
    <>
      <div>
        <div className="min-h-screen bg-background text-ink reveal-ready">
          <Header />
          <main>
            <DynamicZone data={data?.companies[0]?.content}/>
          </main>
          <Footer />
        </div>
      </div>
    </>
  );
}
