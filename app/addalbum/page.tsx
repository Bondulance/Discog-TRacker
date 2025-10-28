"use client";
import React from 'react'

import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"

import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input";


const formSchema = z.object({
  albumname: z.string().min(1, {
    message: "Albumname must be at least 1 character.",
  }),
   artist: z.string().min(1, {
    message : "Artist must be at least 1 character.",
  })
})

const Page = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver : zodResolver(formSchema),
    defaultValues : {
        albumname : "",
        artist : "",
    }
  })
 const onSubmit = async(values: z.infer<typeof formSchema>) => {
    console.log("Form Submitted", values);
    console.log(process.env.SPOTIFY_CLIENT);
    const res = await fetch("/api/spotify", {
      method : "POST",
      headers : {"Content-Type": "application/json" },
      body : JSON.stringify(values),
    });

    const data = await res.json();
    console.log("Spotify Data:", data);
    if (data.albums?.items?.length > 0) {
    const album = data.albums.items[0];
    alert(`Found: ${album.name} by ${album.artists.map(a => a.name).join(", ")}`);
  } else {
    alert("Album not found!");
  }
 }

  return (
    
    <div className='flex justify-center items-center'>
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 text-white w-[50%] flex flex-col items-center justify-center mt-20">
        <FormField 
          control={form.control}
          name="albumname"
          render={({ field }) => (
            <FormItem className='w-[50%]'>
              <FormLabel className='text-white'>Album Name</FormLabel>
              <FormControl>
                <Input placeholder="Enter in an album name" {...field} />
              </FormControl>
              <FormDescription>
                The name of the Album.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

          <FormField
          control={form.control}
          name="artist"
          render={({ field }) => (
            <FormItem className='w-[50%]'>
              <FormLabel>Album Artist</FormLabel>
              <FormControl>
                <Input placeholder="Enter in the artist of the album" {...field} />
              </FormControl>
              <FormDescription>
                The artist of the Album.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button type="submit">Find Album</Button>
      </form>
    </Form>
    </div>
  )
}


export default Page