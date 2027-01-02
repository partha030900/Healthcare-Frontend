import { applyAsDoctor, getAllDoctors, verifyDoctorAccount } from "@/api";
import { DoctorParams } from "@/types";
import { useMutation, useQuery, useSuspenseQuery } from "@tanstack/react-query";

export function useApplyAsDoctor() {
  return useMutation({
    mutationFn: applyAsDoctor,
  });
}

export function useVerifyDoctorAccount() {
  return useMutation({
    mutationFn: verifyDoctorAccount,
  });
}

export function useGetAllDoctors(params:DoctorParams){
  return useQuery({
    queryKey : ["doctors",params], //uniquely identify a query and manage its cached data
    queryFn :()=> getAllDoctors(params)
  })
}

export function useSuspenseGetAllDoctors(params:DoctorParams){
  return useSuspenseQuery({
    queryKey : ["doctors",params], //passing params makes it dynamic,next.js does not the cahced result instead it updates with the params as before only one cache(doctors) was generated 
    queryFn : () => getAllDoctors(params)
  })
}

export function useApproveDoctor(){
  return useMutation({
    mutationFn: approveDoctor
  })
}