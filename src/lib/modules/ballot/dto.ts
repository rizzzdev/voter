export interface CastVoteDto {
  electionId: string;
  candidateId: string;
  userId: string; // Hanya untuk validasi eligibility dan update hasVoted secara atomik, TIDAK disimpan di VoteBallot!
}
