const EARTH_RADIUS_M = 6_371_000;
const RADIANS = Math.PI / 180;

export function distanceMeters(
    x: number, y: number, longitude: number, latitude: number,
) {
    const a = Math.sin((latitude - y) * RADIANS / 2) ** 2
        + Math.cos(y * RADIANS) * Math.cos(latitude * RADIANS)
        * Math.sin((longitude - x) * RADIANS / 2) ** 2;
    return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(Math.min(1, a)));
}

export function isInsideMapSearchArea(
    x: number, y: number, radiusM: number, longitude: number, latitude: number,
) {
    return distanceMeters(x, y, longitude, latitude) <= radiusM;
}

export function getMapSearchBoundary(x: number, y: number, radiusM: number) {
    const originLat = y * RADIANS;
    const angle = radiusM / EARTH_RADIUS_M;

    return Array.from({ length: 96 }, (_, index) => {
        const bearing = -2 * Math.PI * index / 96;
        const latitude = Math.asin(
            Math.sin(originLat) * Math.cos(angle) + Math.cos(originLat) * Math.sin(angle) * Math.cos(bearing),
        );
        const longitudeOffset = Math.atan2(
            Math.sin(bearing) * Math.sin(angle) * Math.cos(originLat),
            Math.cos(angle) - Math.sin(originLat) * Math.sin(latitude),
        );
        return { latitude: latitude / RADIANS, longitude: x + longitudeOffset / RADIANS };
    });
}
