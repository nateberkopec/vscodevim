import * as vscode from 'vscode';
import { Position } from 'vscode';
import { Mode } from '../mode/mode';
import type { VimState } from '../state/vimState';
import {
  EasyMotionSearchAction,
  IEasyMotion,
  Marker,
  Match,
  SearchOptions,
} from './plugins/easymotion/types';

class NoopEasyMotionSearchAction implements EasyMotionSearchAction {
  searchString = '';
  readonly searchCharCount = 0;

  shouldFire(): boolean {
    return false;
  }

  async fire(_position: Position, _vimState: VimState): Promise<void> {
    return;
  }

  getMatches(_position: Position, _vimState: VimState): Match[] {
    return [];
  }
}

export class NoopEasyMotion implements IEasyMotion {
  accumulation = '';
  previousMode = Mode.Normal;
  markers: Marker[] = [];
  searchAction: EasyMotionSearchAction = new NoopEasyMotionSearchAction();

  addMarker(_marker: Marker): void {
    return;
  }

  findMarkers(_nail: string, _onlyVisible: boolean): Marker[] {
    return [];
  }

  sortedSearch(
    _document: vscode.TextDocument,
    _position: Position,
    _search?: string | RegExp,
    _options?: SearchOptions,
  ): Match[] {
    return [];
  }

  updateDecorations(_editor: vscode.TextEditor): void {
    return;
  }

  clearMarkers(): void {
    return;
  }

  clearDecorations(_editor: vscode.TextEditor): void {
    return;
  }
}
