export const symbols = [
    "sym_bear","sym_wolf","sym_buffalo","sym_elk",
    "sym_card_9","sym_card_10","sym_card_a","sym_card_j","sym_card_k","sym_card_q",
    "sym_scatter_free_spins","sym_wild","sym_wild_expanded"
  ];
  
  export const reels: string[][] = [
    ["sym_card_9","sym_card_10","sym_buffalo","sym_card_a","sym_wild","sym_card_q","sym_bear","sym_card_k","sym_scatter_free_spins","sym_card_j"],
    ["sym_card_k","sym_card_q","sym_buffalo","sym_card_9","sym_wild_expanded","sym_card_10","sym_elk","sym_card_a","sym_wolf","sym_card_j"],
    ["sym_card_q","sym_buffalo","sym_card_j","sym_wild","sym_card_k","sym_card_a","sym_bear","sym_card_10","sym_card_9","sym_scatter_free_spins"],
    ["sym_buffalo","sym_card_9","sym_card_k","sym_wild","sym_card_q","sym_elk","sym_card_j","sym_card_a","sym_card_10","sym_wolf"],
    ["sym_card_10","sym_card_q","sym_card_k","sym_buffalo","sym_card_9","sym_wild_expanded","sym_card_j","sym_card_a","sym_bear","sym_card_q"],
  ];
  
  export const paylines: number[][] = [
    [1,1,1,1,1], [0,0,0,0,0], [2,2,2,2,2],
    [0,1,2,1,0], [2,1,0,1,2], [0,1,1,1,0],
    [2,1,1,1,2], [1,0,1,0,1], [1,2,1,2,1],
    [0,0,1,2,2], [2,2,1,0,0], [0,1,2,2,2],
    [2,1,0,0,0], [1,0,0,0,1], [1,2,2,2,1],
    [0,1,0,1,0], [2,1,2,1,2], [1,1,0,1,1],
    [1,1,2,1,1], [0,2,0,2,0]
  ];
  
  export const payouts: Record<string, Record<number, number>> = {
    sym_buffalo: {3: 50, 4: 150, 5: 500},
    sym_bear:    {3: 30, 4: 100, 5: 300},
    sym_wolf:    {3: 25, 4: 80,  5: 250},
    sym_elk:     {3: 20, 4: 70,  5: 200},
  
    sym_card_a:  {3: 10, 4: 25,  5: 100},
    sym_card_k:  {3: 10, 4: 25,  5: 100},
    sym_card_q:  {3: 5,  4: 20,  5: 75},
    sym_card_j:  {3: 5,  4: 15,  5: 50},
    sym_card_10: {3: 5,  4: 10,  5: 30},
    sym_card_9:  {3: 5,  4: 10,  5: 30},
  
    sym_scatter_free_spins: {}, 
    sym_wild: {}, 
    sym_wild_expanded: {}
  };
  