"use client";

import "react"
import type React from "react"
import { SimpleLoaderView } from './SimpleLoaderView'

interface SimpleLoaderProps {
  message?: string;
}

export const SimpleLoader: React.FC<SimpleLoaderProps> = ({ message }) => {
  return <SimpleLoaderView message={message} />
};

export default SimpleLoader;