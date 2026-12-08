"use client";
import SimpleLoader from "../ui/SimpleLoader"

export interface MainContentAreaView2Props {
  targetRoute: null | string
}

export function MainContentAreaView2({ targetRoute }: MainContentAreaView2Props) {
  return (<div className="p-4">
        <SimpleLoader message={`Loading ${targetRoute || 'page'}...`} />
      </div>)
}
