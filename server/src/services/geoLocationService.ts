import { Prisma, PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const createGeoLocationService = async(
    data: Prisma.GeoLocationCreateInput)=>{
    return await prisma.geoLocation.create({data})}
export const getGeoLocationService = async(
    where: Prisma.GeoLocationWhereInput, take:number, skip:number)=>{
    return await prisma.geoLocation.findMany({where,take,skip})}
export const updateGeoLocationService = async(id: number, data:Prisma.GeoLocationUpdateInput)=>{
    return await prisma.geoLocation.update({
    where:{id},
data})}
export const deleteGeoLocationService = async(id: number)=>{return await prisma.geoLocation.delete({where:{id}})}