import { Component, ElementRef, ViewChild } from '@angular/core';
import { NgFor } from '@angular/common';

interface CarouselSlide {
  title: string;
  description: string;
  image: string;
  trailer: string;
  likes: number;
  liked: boolean;
}

@Component({
  selector: 'app-carousel',
  standalone: true,
  imports: [NgFor],
  templateUrl: './caroussel.html',
  styleUrls: ['./caroussel.css'],
})
export class CarouselComponent {
  @ViewChild('carousel', { static: false }) carousel?: ElementRef<HTMLDivElement>;

  slides: CarouselSlide[] = [
    {
      title: 'The Odyssey',
      description: 'An upcoming epic fantasy action film written and directed by Christopher Nolan.',
      image: 'https://images.openai.com/static-rsc-4/ToUxwzMjmsSZU0fDWJmT_h3OIHnnJMpm6pD_iT3s_WR3KqqQ5oYMW6bZUJn4wRvV1NxSYda_6F5F7mgeJ9ZR6LQS4NEijP7NGNMIt7E73cLuUFv53dbVnQKwPb8dpMluhLEKI-cirw4orgegGhEOUYqOQrb_yx4lGQ-KKzA98p8?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=f_bKjZeJBBI',
      likes: 42,
      liked: false,
    },
    {
      title: 'Spider-Man: Brand New Day',
      description: 'One of the biggest superhero trailers trending globally.',
      image: 'https://images.openai.com/static-rsc-4/YoGyx7lnjN6OMekLMUImp8_RUcU8UY6oD_fi5wL4cCpBxG6kVQsQIeoZcZrT2ni68tbaBw5AWB0nKF6j894SiWgAThGctmMZE2zaYqjUt20DduX4flHnn_bu1RsqS3MEmruUuE4cf_f1ydFuHPdRNgwB5Cykz382dx-5Nw_QD7s?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=aBlsrtxuwss',
      likes: 78,
      liked: false,
    },
    {
      title: 'The Jurassic World Rebirth',
      description: 'Jurassic World Rebirth is a science fiction action film directed by Gareth Edwards.',
      image: 'https://images.openai.com/static-rsc-4/mI33fTsgBOo3woxX5Mvi1jTXzE0XBtUrXEUDS3jp18gHWwXXIQ-D0CNZqdELnRbiWvEOHlK0RkXA3Pagg9KvwPerl38mNO15wRYnd3epMcFpT4IIOyI2Arjy6i4f9ekEFOSBLQP-dareD5yc4h2EX6vyFd8XrIOMFjylNRjvAQQ?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=jan5CFWs9ic&utm_source=chatgpt.com',
      likes: 61,
      liked: false,
    },
    {
      title: 'Dune: Part Two',
      description: 'Dune: Part Two is an upcoming science fiction film directed by Denis Villeneuve.',
      image: 'https://images.openai.com/static-rsc-4/remSTUAguvpmWjz99xRpZZ3PtK21Faxj9sTcrWDxUwUPTa-wk96jmxUJhf3vYjQFP1PKDJOeQLkZz8iUiZnSbF2xOtHXM9r5BeGboGosTcCgDwQiNhQOM_jvGeatMLWxalyaztEWVDSHL80XvlCzl6p5TglJyniT6JRRqX2P6D4?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=Way9Dexny3w&utm_source=chatgpt.com',
      likes: 61,
      liked: false,
    },
    {
      title: 'Oppenheimer',
      description: 'Oppenheimer is a biographical thriller film directed by Christopher Nolan.',
      image: 'https://images.openai.com/static-rsc-4/uDKzG6KVziAMMCeQXgZakCiZKLNvJOr2qhUnheedg8Q2FKLIBIEKHAfg4g4l2YhSp0hOtCJHckoznZvFpKs0Xp0NbaJABMz-xedGVM7buLOds6wE9mNwurRkF2ziIAkuVbtNrxAV4ZhlD9vLiK6BN00YSlYlBz9QLrF_QTrko-8?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=uYPbbksJxIg&utm_source=chatgpt.com',
      likes: 61,
      liked: false,
    },
    {
      title: 'The Batman',
      description: 'The Batman is a 2022 American superhero film directed by Matt Reeves.',
      image: 'https://images.openai.com/static-rsc-4/7sLwahSr2jtH8RNDmcfnduwq17DMQh-8xSm66v-RNNGgdj06Dsb8c_5KG1u85XfgXe82TonUs80km6L8wdhHoEyqD2FCUe0trP64qv7_PaZks0oOTVZy3v2Dm0EmXwZaq2EGccHv9vtXioZSpI4JVnA3TBcSnVaWdTY2D319e5w?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=AJmEaYsLYB8&utm_source=chatgpt.com',
      likes: 61,
      liked: false,
    },
    {
      title: 'The Shwank Redemption',
      description: 'The Shawshank Redemption is a drama film directed by Frank Darabont.',
      image: 'https://images.openai.com/static-rsc-4/nTYJ6e1yQvkms1QONW6S4Ws1JQLSuwSwsbNEM_TFbBh7z2vPmqnCPAPHE-Me0zVh6cHwoynxJ6j6KEoqgHBUn-YW-Bk1oTq1CoYlhaDQO1QQ51tVzsJWAp6czm-SGydJKGMZQofqbOCD14eqReJ2oy5lGr4EwYwmQ52aaqet8DY?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=NmzuHjWmXOc',
      likes: 61,
      liked: false,
    },
    {
      title: '1917',
      description: '1917 is a war film directed by Sam Mendes.',
      image: 'https://images.openai.com/static-rsc-4/KUwNGdQRtbBBhe1lHefEEggRsQj7hwyzf2PTFkR_dO5SQMABp77QiCR85Ld7eBpp693LXd6bOLD5Wgor9gA9mJz9kfFPwdE4cfCBV3vHPGX6C4-893XdaDAM0JILEy3nBGK-Th4buwgD_zYYQhuhLmxt3O1uEdflKNxvcsYFOlg?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=YqNYrYUiMfg',
      likes: 61,
      liked: false,
    },
    {
      title: 'Interstellar',
      description: 'Interstellar is a science fiction epic directed by Christopher Nolan.',
      image: 'https://images.openai.com/static-rsc-4/0I2I5WxSXNXTrC500r6WzTBKkdeOrlorlVmLbsbKnQrYXXmwJ2q48ZAx-_YUY5nI6JKJwVIMUpSflD9HSRR8I3SHfP-_gyH5zFHNRzYTf6YhtsF4GCq0hpE07Al04xWeB3_tdBQB8GE05rIlMS9Fz4HFC4BKllAE8B449BGPefI?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=zSWdZVtXT7E',
      likes: 61,
      liked: false,
    },
    {
      title: 'Titanic',
      description: 'Titanic is a romance disaster film directed by James Cameron.',
      image: 'https://images.openai.com/static-rsc-4/JYAnmgsxg3r9NbHLnmRd3iGlPgTfkW-NnqX3EGRQtSPH-eyi5IvIHUfQ3deuJ1c8qWnT3L31c9V2u2-m6gGOH0BIpQUjT6D3TF-1mCRGh4Adq2e9bU1Rmy3Z5qRJuGaEgFlIifj7wEyngLDTWUhaOpH0knMbyCh7gYxe-Pr_jhg?purpose=inline',
      trailer: 'https://www.youtube.com/watch?v=kVrqfYjkTdQ',
      likes: 61,
      liked: false,
    }

  ];

  moveSlide(direction: number): void {
    if (!this.carousel) {
      return;
    }

    const carousel = this.carousel.nativeElement;
    const card = carousel.querySelector('.movie-card') as HTMLElement | null;
    if (!card) {
      return;
    }

    const scrollAmount = card.offsetWidth + 20;
    carousel.scrollBy({ left: direction * scrollAmount, behavior: 'smooth' });
  }

  toggleLike(index: number): void {
    this.slides[index].liked = !this.slides[index].liked;
  }
}
