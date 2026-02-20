const skills: string[] = ['Bash','Counter','Healing','Damage','Support'];

interface Character {
    name: string;
    hp: number;
    skills: string[];
    hometown?: string; // Optional property
};

const strider: Character = {
    name: 'Strider',
    hp: 100,
    skills: ['Bash','Counter'],
    hometown: 'Windfall Island'
};

strider.hometown = "Rivendell";

console.table(strider);


export {};