export class Article {
  title: string;
  link: string;
  votes: number;

  constructor(title: string, link: string, votes = 0) {
    this.title = title;
    this.link = link;
    this.votes = votes;
  }

  voteUp(): void {
    this.votes += 1;
  }

  voteDown(): void {
    this.votes -= 1;
  }
}
