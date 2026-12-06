export type Team = { name: string; voluntaryUpgrade?: boolean };
export type Section = { name: string; teams: Team[] };
export type Classification = { name: string; teamCount: number; sections: Section[] };

// Source: official WPIAL 2026-27 Boys' Basketball Rosters page, updated December 4, 2026.
export const classifications: Classification[] = [
  { name: "6A", teamCount: 15, sections: [
    { name: "Section 1", teams: [{name:"Butler"},{name:"Central Catholic",voluntaryUpgrade:true},{name:"Fox Chapel"},{name:"North Allegheny"},{name:"North Hills"},{name:"Pine-Richland"},{name:"Seneca Valley"}] },
    { name: "Section 2", teams: [{name:"Baldwin"},{name:"Canon-McMillan"},{name:"Connellsville"},{name:"Hempfield Area"},{name:"Mt. Lebanon"},{name:"Norwin"},{name:"Peters Township"},{name:"Upper St. Clair",voluntaryUpgrade:true}] },
  ]},
  { name: "5A", teamCount: 25, sections: [
    { name: "Section 1", teams: [{name:"Armstrong"},{name:"Franklin Regional"},{name:"Greater Latrobe"},{name:"Indiana"},{name:"Kiski Area"},{name:"Penn-Trafford"}] },
    { name: "Section 2", teams: [{name:"Gateway"},{name:"McKeesport"},{name:"Penn Hills"},{name:"Plum"},{name:"Shaler"},{name:"Woodland Hills"}] },
    { name: "Section 3", teams: [{name:"Albert Gallatin"},{name:"Bethel Park"},{name:"Laurel Highlands"},{name:"Thomas Jefferson"},{name:"Trinity"},{name:"Uniontown"}] },
    { name: "Section 4", teams: [{name:"Chartiers Valley"},{name:"Mars"},{name:"Montour"},{name:"Moon"},{name:"New Castle"},{name:"South Fayette"},{name:"West Allegheny"}] },
  ]},
  { name: "4A", teamCount: 25, sections: [
    { name: "Section 1", teams: [{name:"Burrell"},{name:"Derry"},{name:"Freeport"},{name:"Highlands"},{name:"Knoch"},{name:"Valley"}] },
    { name: "Section 2", teams: [{name:"Beaver"},{name:"Blackhawk"},{name:"Central Valley"},{name:"Ellwood City"},{name:"Hopewell"},{name:"Lincoln Park"}] },
    { name: "Section 3", teams: [{name:"Belle Vernon"},{name:"Elizabeth Forward"},{name:"Greensburg Salem"},{name:"Mt. Pleasant"},{name:"Ringgold"},{name:"Yough"}] },
    { name: "Section 4", teams: [{name:"Avonworth"},{name:"Deer Lakes"},{name:"Hampton"},{name:"North Catholic"},{name:"Sewickley Academy",voluntaryUpgrade:true},{name:"West Mifflin"}] },
  ]},
  { name: "3A", teamCount: 24, sections: [
    { name: "Section 1", teams: [{name:"Aliquippa"},{name:"Beaver Falls"},{name:"Mohawk"},{name:"New Brighton"},{name:"Neshannock"},{name:"Riverside"}] },
    { name: "Section 2", teams: [{name:"Ambridge"},{name:"Carlynton"},{name:"Freedom Area"},{name:"Keystone Oaks"},{name:"Quaker Valley"},{name:"Seton LaSalle"}] },
    { name: "Section 3", teams: [{name:"Apollo-Ridge"},{name:"East Allegheny"},{name:"Ligonier Valley"},{name:"Propel Braddock Hills"},{name:"Shady Side Academy"},{name:"South Allegheny"},{name:"Steel Valley"}] },
    { name: "Section 4", teams: [{name:"Brownsville"},{name:"Charleroi"},{name:"McGuffey"},{name:"South Park"},{name:"Southmoreland"},{name:"Waynesburg Central"}] },
  ]},
  { name: "2A", teamCount: 32, sections: [
    { name: "Section 1", teams: [{name:"Laurel"},{name:"Rochester"},{name:"Shenango"},{name:"South Side"},{name:"Union"},{name:"Western Beaver"}] },
    { name: "Section 2", teams: [{name:"Bishop Canevin",voluntaryUpgrade:true},{name:"Brentwood"},{name:"Northgate"},{name:"O.L. Sacred Heart"},{name:"Propel Montour"},{name:"Sto-Rox"}] },
    { name: "Section 3", teams: [{name:"Eden Christian Academy"},{name:"Jeannette"},{name:"Riverview"},{name:"Springdale"},{name:"The Neighborhood Academy"},{name:"Winchester Thurston"}] },
    { name: "Section 4", teams: [{name:"Bentworth"},{name:"Bethlehem-Center"},{name:"California"},{name:"Carmichaels"},{name:"Clairton"},{name:"Frazier"},{name:"Mapletown",voluntaryUpgrade:true}] },
    { name: "Section 5", teams: [{name:"Avella",voluntaryUpgrade:true},{name:"Burgettstown"},{name:"Chartiers-Houston"},{name:"Fort Cherry"},{name:"Jefferson-Morgan"},{name:"Washington"},{name:"West Greene",voluntaryUpgrade:true}] },
  ]},
  { name: "1A", teamCount: 14, sections: [
    { name: "Section 1", teams: [{name:"Aquinas Academy"},{name:"Beaver County Christian"},{name:"Cornell"},{name:"Environmental Charter"},{name:"Nazareth Prep"},{name:"The Summit Academy"},{name:"Trinity Christian"}] },
    { name: "Section 2", teams: [{name:"Geibel Catholic"},{name:"Greensburg Central Catholic"},{name:"Imani Christian Academy",voluntaryUpgrade:true},{name:"Leechburg"},{name:"Monessen"},{name:"Saint Joseph"},{name:"Serra Catholic"}] },
  ]},
];

export const totalTeams = classifications.reduce((sum, c) => sum + c.sections.reduce((s, section) => s + section.teams.length, 0), 0);
